from fastapi import APIRouter, Depends, HTTPException, status
from typing import List, Any, Optional
from bson import ObjectId
from database import get_db
from schemas import ServiceLogCreate
from routers.auth import get_current_user

router = APIRouter(
    prefix="/api/service-log",
    tags=["Service Log"],
    dependencies=[Depends(get_current_user)]
)

@router.post("/", response_model=dict)
async def create_service_log(log: ServiceLogCreate, db: Any = Depends(get_db)):
    log_dict = log.dict()
    result = await db["service_logs"].insert_one(log_dict)
    created_log = await db["service_logs"].find_one({"_id": result.inserted_id})
    created_log["_id"] = str(created_log["_id"])
    return created_log

@router.get("/", response_model=List[dict])
async def get_service_logs(date: Optional[str] = None, resident_id: Optional[str] = None, db: Any = Depends(get_db)):
    query = {}
    if date:
        query["date"] = date
    if resident_id:
        query["resident_id"] = resident_id
        
    cursor = db["service_logs"].find(query)
    logs = await cursor.to_list(length=100)
    for log in logs:
        log["_id"] = str(log["_id"])
    return logs
