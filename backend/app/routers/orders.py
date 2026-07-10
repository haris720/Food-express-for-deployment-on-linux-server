from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session, joinedload

from .. import models, schemas
from ..auth import get_current_user
from ..database import get_db

router = APIRouter(prefix="/api/orders", tags=["orders"])


def _serialize_order(order: models.Order) -> schemas.OrderOut:
    out = schemas.OrderOut.model_validate(order)
    out.restaurant_name = order.restaurant.name if order.restaurant else None
    out.restaurant_emoji = order.restaurant.image_emoji if order.restaurant else None
    return out


@router.post("", response_model=schemas.OrderOut, status_code=201)
def create_order(
    payload: schemas.OrderCreate,
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    restaurant = db.query(models.Restaurant).filter(models.Restaurant.id == payload.restaurant_id).first()
    if not restaurant:
        raise HTTPException(status_code=404, detail="Restaurant not found")
    if not payload.items:
        raise HTTPException(status_code=400, detail="Order must contain at least one item")

    menu_item_ids = [item.menu_item_id for item in payload.items]
    menu_items = (
        db.query(models.MenuItem)
        .filter(models.MenuItem.id.in_(menu_item_ids), models.MenuItem.restaurant_id == restaurant.id)
        .all()
    )
    menu_map = {mi.id: mi for mi in menu_items}
    if len(menu_map) != len(set(menu_item_ids)):
        raise HTTPException(status_code=400, detail="One or more menu items are invalid for this restaurant")

    subtotal = sum(menu_map[item.menu_item_id].price * item.quantity for item in payload.items)
    if subtotal < restaurant.min_order:
        raise HTTPException(
            status_code=400,
            detail=f"Minimum order for {restaurant.name} is ${restaurant.min_order:.2f}",
        )

    order = models.Order(
        user_id=current_user.id,
        restaurant_id=restaurant.id,
        delivery_address=payload.delivery_address,
        payment_method=payload.payment_method,
        subtotal=subtotal,
        delivery_fee=restaurant.delivery_fee,
        total=subtotal + restaurant.delivery_fee,
        status="placed",
    )
    db.add(order)
    db.flush()

    for item in payload.items:
        mi = menu_map[item.menu_item_id]
        db.add(models.OrderItem(
            order_id=order.id,
            menu_item_id=mi.id,
            name=mi.name,
            price=mi.price,
            quantity=item.quantity,
        ))

    db.commit()
    db.refresh(order)
    return _serialize_order(order)


@router.get("", response_model=list[schemas.OrderOut])
def list_orders(
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    orders = (
        db.query(models.Order)
        .options(joinedload(models.Order.items), joinedload(models.Order.restaurant))
        .filter(models.Order.user_id == current_user.id)
        .order_by(models.Order.created_at.desc())
        .all()
    )
    return [_serialize_order(o) for o in orders]


@router.get("/{order_id}", response_model=schemas.OrderOut)
def get_order(
    order_id: int,
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    order = (
        db.query(models.Order)
        .options(joinedload(models.Order.items), joinedload(models.Order.restaurant))
        .filter(models.Order.id == order_id, models.Order.user_id == current_user.id)
        .first()
    )
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    return _serialize_order(order)
