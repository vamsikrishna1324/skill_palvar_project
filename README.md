# MT Medimorph – Personalized Meal Tracker System

This is the full-stack web application for MT Medimorph. It is designed for care facilities and uses AI for personalized meal planning based on various resident dietary restrictions, allergies, preferences, and available inventory.

## Features
- **Authentication**: JWT-based secure user login & registration.
- **Resident Management**: Track profiles, dietary preferences, and allergies.
- **Inventory Tracking**: Monitor stock levels of food items.
- **AI Meal Generation**: Automatically generate healthy, personalized meal plans for residents.
- **Reports & Service Logs**: Track meals served and analyze dining statistics.

## Tech Stack
- **Frontend**: React, Vite, Tailwind CSS, shadcn-ui.
- **Backend**: FastAPI (Python), Motor (Async MongoDB Driver).
- **Database**: MongoDB.

## Getting Started

### Prerequisites
- Node.js (for React frontend)
- Python 3.9+ (for FastAPI backend)
- MongoDB running locally (or adjust the `.env` connection string)

### Running the Backend
1. Navigate to the `backend` folder: `cd backend`
2. Activate your virtual environment: `.\venv\Scripts\activate` (Windows) or `source venv/bin/activate` (Mac/Linux)
3. Install requirements (if not done): `pip install -r requirements.txt`
4. Start the server: `uvicorn main:app --reload --port 8000`

### Running the Frontend
1. Stay in the root directory.
2. Install dependencies: `npm install`
3. Start the dev server: `npm run dev`

The app will be available at [http://localhost:5173](http://localhost:5173) (or whichever port Vite provides).
