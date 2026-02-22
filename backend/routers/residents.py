from fastapi import APIRouter, Depends, HTTPException, status
from typing import List, Any
from bson import ObjectId
from database import get_db
from schemas import ResidentCreate, ResidentResponse
from routers.auth import get_current_user

router = APIRouter(
    prefix="/api/residents",
    tags=["Residents"]
    # Temporarily disabled auth to allow frontend testing without JWT login
    # dependencies=[Depends(get_current_user)]
)

@router.post("/", response_model=ResidentResponse)
async def create_resident(resident: ResidentCreate, db: Any = Depends(get_db)):
    resident_dict = resident.dict()
    result = await db["residents"].insert_one(resident_dict)
    created_resident = await db["residents"].find_one({"_id": result.inserted_id})
    created_resident["_id"] = str(created_resident["_id"])
    return created_resident

@router.get("/", response_model=List[ResidentResponse])
async def get_residents(db: Any = Depends(get_db)):
    residents_cursor = db["residents"].find()
    residents = await residents_cursor.to_list(length=100)
    for res in residents:
        res["_id"] = str(res["_id"])
    return residents

@router.get("/{resident_id}", response_model=ResidentResponse)
async def get_resident(resident_id: str, db: Any = Depends(get_db)):
    if not ObjectId.is_valid(resident_id):
        raise HTTPException(status_code=400, detail="Invalid ID format")
    
    resident = await db["residents"].find_one({"_id": ObjectId(resident_id)})
    if not resident:
        raise HTTPException(status_code=404, detail="Resident not found")
    resident["_id"] = str(resident["_id"])
    return resident

@router.put("/{resident_id}", response_model=ResidentResponse)
async def update_resident(resident_id: str, resident_update: ResidentCreate, db: Any = Depends(get_db)):
    if not ObjectId.is_valid(resident_id):
        raise HTTPException(status_code=400, detail="Invalid ID format")
        
    result = await db["residents"].update_one(
        {"_id": ObjectId(resident_id)},
        {"$set": resident_update.dict()}
    )
    if result.modified_count == 0:
        # Check if it even exists
        existing = await db["residents"].find_one({"_id": ObjectId(resident_id)})
        if not existing:
            raise HTTPException(status_code=404, detail="Resident not found")
        
    updated_resident = await db["residents"].find_one({"_id": ObjectId(resident_id)})
    updated_resident["_id"] = str(updated_resident["_id"])
    return updated_resident

@router.delete("/{resident_id}")
async def delete_resident(resident_id: str, db: Any = Depends(get_db)):
    if not ObjectId.is_valid(resident_id):
        raise HTTPException(status_code=400, detail="Invalid ID format")
        
    result = await db["residents"].delete_one({"_id": ObjectId(resident_id)})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Resident not found")
    return {"message": "Resident deleted successfully"}
