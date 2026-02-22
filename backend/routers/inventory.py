from fastapi import APIRouter, Depends, HTTPException, status
from typing import List, Any
from bson import ObjectId
from database import get_db
from schemas import FoodItemCreate, FoodItemResponse
from routers.auth import get_current_user

router = APIRouter(
    prefix="/api/inventory",
    tags=["Inventory"]
    # Temporarily disabled auth to allow frontend testing without JWT login
    # dependencies=[Depends(get_current_user)]
)

@router.post("/", response_model=FoodItemResponse)
async def create_food_item(item: FoodItemCreate, db: Any = Depends(get_db)):
    item_dict = item.dict()
    result = await db["inventory"].insert_one(item_dict)
    created_item = await db["inventory"].find_one({"_id": result.inserted_id})
    created_item["_id"] = str(created_item["_id"])
    return created_item

@router.get("/", response_model=List[FoodItemResponse])
async def get_inventory(db: Any = Depends(get_db)):
    cursor = db["inventory"].find()
    items = await cursor.to_list(length=500)
    for item in items:
        item["_id"] = str(item["_id"])
    return items

@router.put("/{item_id}", response_model=FoodItemResponse)
async def update_food_item(item_id: str, item_update: FoodItemCreate, db: Any = Depends(get_db)):
    if not ObjectId.is_valid(item_id):
        raise HTTPException(status_code=400, detail="Invalid ID format")
        
    result = await db["inventory"].update_one(
        {"_id": ObjectId(item_id)},
        {"$set": item_update.dict()}
    )
    if result.modified_count == 0:
        existing = await db["inventory"].find_one({"_id": ObjectId(item_id)})
        if not existing:
            raise HTTPException(status_code=404, detail="Food item not found")
        
    updated_item = await db["inventory"].find_one({"_id": ObjectId(item_id)})
    updated_item["_id"] = str(updated_item["_id"])
    return updated_item

@router.delete("/{item_id}")
async def delete_food_item(item_id: str, db: Any = Depends(get_db)):
    if not ObjectId.is_valid(item_id):
        raise HTTPException(status_code=400, detail="Invalid ID format")
        
    result = await db["inventory"].delete_one({"_id": ObjectId(item_id)})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Food item not found")
    return {"message": "Food item deleted successfully"}
