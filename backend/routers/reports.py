from fastapi import APIRouter, Depends, HTTPException, status
from typing import List, Any, Dict
from database import get_db
from routers.auth import get_current_user
from datetime import datetime, timedelta

router = APIRouter(
    prefix="/api/reports",
    tags=["Reports"],
    dependencies=[Depends(get_current_user)]
)

@router.get("/dashboard", response_model=Dict[str, Any])
async def get_dashboard_stats(db: Any = Depends(get_db)):
    """ Returns summary statistics for the dashboard """
    resident_count = await db["residents"].count_documents({})
    inventory_items = await db["inventory"].count_documents({})
    meal_plans_count = await db["meal_plans"].count_documents({})
    
    return {
        "total_residents": resident_count,
        "total_inventory_items": inventory_items,
        "total_meal_plans": meal_plans_count,
        "report_generated_at": datetime.now().isoformat()
    }
