from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List
from datetime import datetime

# --- User & Auth Schemas ---
class UserCreate(BaseModel):
    email: EmailStr
    password: str
    full_name: str
    role: str = "staff" # admin, staff, dietitian

class UserResponse(BaseModel):
    id: str = Field(alias="_id")
    email: EmailStr
    full_name: str
    role: str

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

# --- Resident Schemas ---
class ResidentBase(BaseModel):
    name: str
    room_number: str
    dietary_preferences: List[str] = []
    allergies: List[str] = []
    medical_conditions: List[str] = []
    notes: Optional[str] = None

class ResidentCreate(ResidentBase):
    pass

class ResidentResponse(ResidentBase):
    id: str = Field(alias="_id")

# --- Food Item Schema ---
class FoodItemBase(BaseModel):
    name: str
    category: str
    allergens: List[str] = []
    stock_quantity: int = 0
    unit: str
    expiry_date: Optional[str] = None
    status: str = "sufficient" # sufficient, low, critical

class FoodItemCreate(FoodItemBase):
    pass

class FoodItemResponse(FoodItemBase):
    id: str = Field(alias="_id")

# --- Meal Plan Schema ---
class MealPlanCreate(BaseModel):
    resident_id: str
    date: str
    meal_type: str # breakfast, lunch, dinner, snack
    food_items: List[str] # List of food item IDs
    notes: Optional[str] = None

# --- Service Log Schema ---
class ServiceLogCreate(BaseModel):
    resident_id: str
    meal_plan_id: str
    date: str
    status: str # consumed, missed, special
    notes: Optional[str] = None

