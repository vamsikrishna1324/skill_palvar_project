from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os

app = FastAPI(title="MT MediMorph API", description="Personalized Meal Tracker System API")

# Configure CORS
origins = [
    "http://localhost:5173", # Default Vite dev server
    "http://localhost:8080",
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

from routers import auth, residents, inventory, meals, service_log, reports

app.include_router(auth.router)
app.include_router(residents.router)
app.include_router(inventory.router)
app.include_router(meals.router)
app.include_router(service_log.router)
app.include_router(reports.router)

@app.get("/")
async def root():
    return {"message": "Welcome to MT MediMorph API"}
