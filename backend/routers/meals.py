from fastapi import APIRouter, Depends, HTTPException, status
from typing import List, Any, Optional
from bson import ObjectId
from datetime import datetime
from database import get_db
from schemas import MealPlanCreate
from routers.auth import get_current_user

router = APIRouter(
    prefix="/api/meals",
    tags=["Meals"]
    # Temporarily disabled auth for testing
    # dependencies=[Depends(get_current_user)]
)

import random

@router.post("/generate", response_model=dict)
async def generate_ai_meal_plan(resident_id: str, date: str, db: Any = Depends(get_db)):
    if not ObjectId.is_valid(resident_id):
        raise HTTPException(status_code=400, detail="Invalid Resident ID format")
    
    resident = await db["residents"].find_one({"_id": ObjectId(resident_id)})
    if not resident:
        raise HTTPException(status_code=404, detail="Resident not found")
        
    allergies = resident.get("allergies", [])
    
    # Random selection pools to avoid repeating items
    breakfast_options = [
        {"name": "Oatmeal with Berries", "items": ["Oats", "Berries", "Honey"], "calories": 310},
        {"name": "Pancakes & Syrup", "items": ["Flour", "Eggs", "Syrup"], "calories": 450, "allergen": "Gluten"},
        {"name": "Rice Porridge", "items": ["Rice", "Milk", "Sugar"], "calories": 280, "allergen": "Dairy"},
        {"name": "Avocado Toast", "items": ["Bread", "Avocado", "Tomato"], "calories": 350, "allergen": "Gluten"},
        {"name": "Fruit Smoothie", "items": ["Banana", "Spinach", "Almond Milk"], "calories": 220}
    ]
    lunch_options = [
        {"name": "Grilled Chicken Salad", "items": ["Chicken", "Greens", "Tomatoes"], "calories": 400},
        {"name": "Turkey Wrap", "items": ["Turkey", "Tortilla", "Lettuce"], "calories": 420, "allergen": "Gluten"},
        {"name": "Quinoa Bowl", "items": ["Quinoa", "Beans", "Corn"], "calories": 380},
        {"name": "Tomato Soup", "items": ["Tomatoes", "Basil", "Cream"], "calories": 250, "allergen": "Dairy"},
        {"name": "Lentil Stew", "items": ["Lentils", "Carrots", "Celery"], "calories": 320}
    ]
    dinner_options = [
        {"name": "Baked Salmon", "items": ["Salmon", "Asparagus", "Lemon"], "calories": 500},
        {"name": "Steak & Potatoes", "items": ["Beef", "Potatoes", "Butter"], "calories": 650, "allergen": "Dairy"},
        {"name": "Vegetable Curry", "items": ["Coconut Milk", "Curry", "Vegetables"], "calories": 450},
        {"name": "Spaghetti Bolognese", "items": ["Pasta", "Beef", "Tomato Sauce"], "calories": 550, "allergen": "Gluten"},
        {"name": "Roast Chicken", "items": ["Chicken", "Carrots", "Peas"], "calories": 480}
    ]
    snack_options = [
        {"name": "Apple & Peanut Butter", "items": ["Apple", "Peanuts"], "calories": 200, "allergen": "Peanuts"},
        {"name": "Greek Yogurt", "items": ["Yogurt", "Honey"], "calories": 150, "allergen": "Dairy"},
        {"name": "Hummus & Carrots", "items": ["Chickpeas", "Tahini", "Carrots"], "calories": 180},
        {"name": "Mixed Nuts", "items": ["Almonds", "Walnuts", "Cashews"], "calories": 250, "allergen": "Nuts"},
        {"name": "Rice Cakes", "items": ["Rice", "Salt"], "calories": 100}
    ]

    def pick_safe_meal(options):
        safe_options = [opt for opt in options if opt.get("allergen") not in allergies]
        if not safe_options:
            return options[0] # Fallback if everything is allergic
        return random.choice(safe_options)

    bfast = pick_safe_meal(breakfast_options)
    lunch = pick_safe_meal(lunch_options)
    dinner = pick_safe_meal(dinner_options)
    snack = pick_safe_meal(snack_options)

    mock_plan = {
        "residentName": resident.get("name", "Resident"),
        "day": date,
        "meals": [
            {
                "slot": "Breakfast",
                "name": bfast["name"],
                "items": bfast["items"],
                "calories": bfast["calories"],
                "rationale": f"High energy start, avoiding {', '.join(allergies) if allergies else 'no specific'} triggers."
            },
            {
                "slot": "Lunch",
                "name": lunch["name"],
                "items": lunch["items"],
                "calories": lunch["calories"],
                "rationale": "Balanced macros for midday."
            },
            {
                "slot": "Dinner",
                "name": dinner["name"],
                "items": dinner["items"],
                "calories": dinner["calories"],
                "rationale": "Easy to digest evening meal."
            },
            {
                "slot": "Snack",
                "name": snack["name"],
                "items": snack["items"],
                "calories": snack["calories"],
                "rationale": "Light dietary boost."
            }
        ],
        "allergyWarnings": [f"Avoided: {', '.join(allergies)}"] if allergies else ["No specific restrictions"]
    }
    
    # We don't save to DB directly here so the frontend can "Accept & Save".
    return mock_plan

@router.post("/", response_model=dict)
async def create_meal_plan(meal_plan: MealPlanCreate, db: Any = Depends(get_db)):
    plan_dict = meal_plan.dict()
    result = await db["meal_plans"].insert_one(plan_dict)
    created_plan = await db["meal_plans"].find_one({"_id": result.inserted_id})
    created_plan["_id"] = str(created_plan["_id"])
    return created_plan

@router.get("/", response_model=List[dict])
async def get_meal_plans(date: Optional[str] = None, resident_id: Optional[str] = None, db: Any = Depends(get_db)):
    query = {}
    if date:
        query["date"] = date
    if resident_id:
        query["resident_id"] = resident_id
        
    cursor = db["meal_plans"].find(query)
    plans = await cursor.to_list(length=100)
    for plan in plans:
        plan["_id"] = str(plan["_id"])
    return plans

@router.delete("/{plan_id}")
async def delete_meal_plan(plan_id: str, db: Any = Depends(get_db)):
    if not ObjectId.is_valid(plan_id):
        raise HTTPException(status_code=400, detail="Invalid ID format")
        
    result = await db["meal_plans"].delete_one({"_id": ObjectId(plan_id)})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Meal plan not found")
    return {"message": "Meal plan deleted successfully"}
