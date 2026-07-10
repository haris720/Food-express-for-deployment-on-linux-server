from datetime import datetime
from typing import List, Optional

from pydantic import BaseModel, EmailStr, Field


# ---------- User / Auth ----------

class UserCreate(BaseModel):
    full_name: str = Field(min_length=2, max_length=80)
    email: EmailStr
    phone: Optional[str] = None
    password: str = Field(min_length=6, max_length=100)
    address: Optional[str] = None


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserOut(BaseModel):
    id: int
    full_name: str
    email: str
    phone: Optional[str] = None
    address: Optional[str] = None

    class Config:
        from_attributes = True


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut


class UserUpdate(BaseModel):
    full_name: Optional[str] = None
    phone: Optional[str] = None
    address: Optional[str] = None


# ---------- Menu ----------

class MenuItemOut(BaseModel):
    id: int
    name: str
    description: Optional[str] = None
    price: float
    category: str
    image_emoji: str
    is_vegetarian: bool
    is_popular: bool

    class Config:
        from_attributes = True


# ---------- Restaurant ----------

class RestaurantOut(BaseModel):
    id: int
    name: str
    cuisine: str
    description: Optional[str] = None
    image_emoji: str
    banner_color: str
    location: str
    rating: float
    delivery_time_minutes: int
    delivery_fee: float
    min_order: float
    is_featured: bool

    class Config:
        from_attributes = True


class RestaurantDetailOut(RestaurantOut):
    menu_items: List[MenuItemOut] = []


# ---------- Orders ----------

class OrderItemIn(BaseModel):
    menu_item_id: int
    quantity: int = Field(gt=0, le=50)


class OrderCreate(BaseModel):
    restaurant_id: int
    items: List[OrderItemIn]
    delivery_address: str
    payment_method: str = "cash"


class OrderItemOut(BaseModel):
    id: int
    menu_item_id: int
    name: str
    price: float
    quantity: int

    class Config:
        from_attributes = True


class OrderOut(BaseModel):
    id: int
    restaurant_id: int
    status: str
    delivery_address: str
    payment_method: str
    subtotal: float
    delivery_fee: float
    total: float
    created_at: datetime
    items: List[OrderItemOut] = []
    restaurant_name: Optional[str] = None
    restaurant_emoji: Optional[str] = None

    class Config:
        from_attributes = True
