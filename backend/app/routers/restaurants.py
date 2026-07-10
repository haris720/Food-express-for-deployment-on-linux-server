from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session, joinedload

from .. import models, schemas
from ..database import get_db

router = APIRouter(prefix="/api/restaurants", tags=["restaurants"])


@router.get("", response_model=list[schemas.RestaurantOut])
def list_restaurants(
    search: Optional[str] = Query(None, description="Search by name or cuisine"),
    cuisine: Optional[str] = Query(None),
    db: Session = Depends(get_db),
):
    query = db.query(models.Restaurant)
    if search:
        like = f"%{search.lower()}%"
        query = query.filter(
            (models.Restaurant.name.ilike(like)) | (models.Restaurant.cuisine.ilike(like))
        )
    if cuisine and cuisine.lower() != "all":
        query = query.filter(models.Restaurant.cuisine.ilike(cuisine))
    return query.order_by(models.Restaurant.is_featured.desc(), models.Restaurant.rating.desc()).all()


@router.get("/cuisines", response_model=list[str])
def list_cuisines(db: Session = Depends(get_db)):
    rows = db.query(models.Restaurant.cuisine).distinct().all()
    return sorted({r[0] for r in rows})


@router.get("/{restaurant_id}", response_model=schemas.RestaurantDetailOut)
def get_restaurant(restaurant_id: int, db: Session = Depends(get_db)):
    restaurant = (
        db.query(models.Restaurant)
        .options(joinedload(models.Restaurant.menu_items))
        .filter(models.Restaurant.id == restaurant_id)
        .first()
    )
    if not restaurant:
        raise HTTPException(status_code=404, detail="Restaurant not found")
    return restaurant
