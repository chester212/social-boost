
"""
SOCIAL BOOST
Creator Community Platform
Backend API - Version 1.0

Development scaffold.
Database authentication and persistent storage
will be connected in a later stage.
"""

import os
from datetime import datetime, timezone
from typing import Optional

from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field


# ==========================================
# 1. APPLICATION CONFIGURATION
# ==========================================

APP_NAME = "SOCIAL BOOST API"
APP_VERSION = "1.0.0"

ENVIRONMENT = os.getenv(
    "APP_ENV",
    "development"
)

cors_setting = os.getenv(
    "CORS_ORIGINS",
    "http://localhost:3000,http://127.0.0.1:5500"
)

ALLOWED_ORIGINS = [
    origin.strip()
    for origin in cors_setting.split(",")
    if origin.strip()
]

app = FastAPI(
    title=APP_NAME,
    version=APP_VERSION,
    description=(
        "API for SOCIAL BOOST creator community platform. "
        "Includes public creator discovery and community activities."
    ),
    docs_url="/docs",
    redoc_url="/redoc"
)


# ==========================================
# 2. CORS CONFIGURATION
# ==========================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type", "Authorization"],
)


# ==========================================
# 3. APPLICATION DATA
# ==========================================

PLATFORMS = [
    {
        "id": "tiktok",
        "name": "TikTok",
        "enabled": True
    },
    {
        "id": "youtube",
        "name": "YouTube",
        "enabled": True
    },
    {
        "id": "instagram",
        "name": "Instagram",
        "enabled": True
    },
    {
        "id": "facebook",
        "name": "Facebook",
        "enabled": True
    }
]


# Demonstration data only.
# These are not real registered users.

CREATORS = [
    {
        "id": "demo-001",
        "name": "Creator Studio",
        "category": "Entertainment",
        "platform": "TikTok",
        "description": "Konten hiburan dan kreativitas"
    },
    {
        "id": "demo-002",
        "name": "Digital Creator",
        "category": "Education",
        "platform": "YouTube",
        "description": "Berbagi ilmu dan tutorial"
    },
    {
        "id": "demo-003",
        "name": "Creative Space",
        "category": "Lifestyle",
        "platform": "Instagram",
        "description": "Inspirasi dan kreativitas"
    },
    {
        "id": "demo-004",
        "name": "Community Hub",
        "category": "Community",
        "platform": "Facebook",
        "description": "Berbagi informasi komunitas"
    }
]


# Community activities do not manipulate
# follows, likes, views, or subscriptions.

COMMUNITY_TASKS = [
    {
        "id": "task-001",
        "title": "Review Konten Kreator",
        "description": "Berikan masukan yang membangun terhadap konten.",
        "category": "feedback",
        "reward_points": 0,
        "status": "available"
    },
    {
        "id": "task-002",
        "title": "Belajar Strategi Konten",
        "description": "Pelajari materi dasar pembuatan konten.",
        "category": "education",
        "reward_points": 0,
        "status": "available"
    },
    {
        "id": "task-003",
        "title": "Berbagi Ide Kreatif",
        "description": "Bagikan ide kreatif untuk komunitas.",
        "category": "community",
        "reward_points": 0,
        "status": "available"
    }
]


# ==========================================
# 4. RESPONSE MODELS
# ==========================================

class FeedbackRequest(BaseModel):

    creator_id: str = Field(
        min_length=1,
        max_length=50
    )

    message: str = Field(
        min_length=5,
        max_length=1000
    )

    category: str = Field(
        default="general",
        max_length=30
    )


class FeedbackResponse(BaseModel):

    success: bool
    message: str
    creator_id: str


# ==========================================
# 5. ROOT ENDPOINT
# ==========================================

@app.get("/")
async def root():

    return {
        "success": True,
        "application": APP_NAME,
        "version": APP_VERSION,
        "environment": ENVIRONMENT,
        "message": "Welcome to SOCIAL BOOST API",
        "documentation": "/docs",
        "health": "/health"
    }


# ==========================================
# 6. HEALTH CHECK
# ==========================================

@app.get("/health")
async def health_check():

    return {
        "success": True,
        "status": "healthy",
        "application": APP_NAME,
        "version": APP_VERSION,
        "timestamp": datetime.now(
            timezone.utc
        ).isoformat(),
        "database": "not_connected"
    }


# ==========================================
# 7. PLATFORM ENDPOINT
# ==========================================

@app.get("/api/v1/platforms")
async def get_platforms():

    return {
        "success": True,
        "total": len(PLATFORMS),
        "platforms": PLATFORMS
    }


# ==========================================
# 8. CREATOR DIRECTORY
# ==========================================

@app.get("/api/v1/creators")
async def get_creators(
    search: Optional[str] = Query(
        default=None,
        max_length=100
    ),
    platform: Optional[str] = Query(
        default=None,
        max_length=30
    )
):

    results = CREATORS.copy()

    if search:

        keyword = search.lower().strip()

        results = [
            creator
            for creator in results
            if keyword in creator["name"].lower()
            or keyword in creator["category"].lower()
            or keyword in creator["description"].lower()
        ]

    if platform:

        results = [
            creator
            for creator in results
            if creator["platform"].lower()
            == platform.lower()
        ]

    return {
        "success": True,
        "total": len(results),
        "data_type": "demo",
        "creators": results
    }


# ==========================================
# 9. CREATOR DETAIL
# ==========================================

@app.get("/api/v1/creators/{creator_id}")
async def get_creator(creator_id: str):

    creator = next(
        (
            item for item in CREATORS
            if item["id"] == creator_id
        ),
        None
    )

    if not creator:

        raise HTTPException(
            status_code=404,
            detail="Creator not found"
        )

    return {
        "success": True,
        "data_type": "demo",
        "creator": creator
    }


# ==========================================
# 10. COMMUNITY TASKS
# ==========================================

@app.get("/api/v1/community/tasks")
async def get_community_tasks():

    return {
        "success": True,
        "total": len(COMMUNITY_TASKS),
        "tasks": COMMUNITY_TASKS
    }


# ==========================================
# 11. SUBMIT CREATOR FEEDBACK
# ==========================================

@app.post(
    "/api/v1/community/feedback",
    response_model=FeedbackResponse
)
async def submit_feedback(
    request: FeedbackRequest
):

    creator_exists = any(
        creator["id"] == request.creator_id
        for creator in CREATORS
    )

    if not creator_exists:

        raise HTTPException(
            status_code=404,
            detail="Creator not found"
        )

    # Feedback is not stored yet.
    # Persistent storage will be added
    # when the cloud database is connected.

    return {
        "success": True,
        "message": (
            "Feedback format validated. "
            "Database storage is not connected yet."
        ),
        "creator_id": request.creator_id
    }


# ==========================================
# 12. SYSTEM INFORMATION
# ==========================================

@app.get("/api/v1/system")
async def system_information():

    return {
        "application": APP_NAME,
        "version": APP_VERSION,
        "environment": ENVIRONMENT,
        "features": {
            "creator_directory": True,
            "platform_directory": True,
            "community_tasks": True,
            "feedback_validation": True,
            "authentication": False,
            "cloud_database": False,
            "persistent_points": False
        }
    }


# ==========================================
# 13. STARTUP MESSAGE
# ==========================================

@app.on_event("startup")
async def startup_event():

    print("--------------------------------")
    print("SOCIAL BOOST API STARTED")
    print("Version:", APP_VERSION)
    print("Environment:", ENVIRONMENT)
    print("Documentation: /docs")
    print("--------------------------------")


# ==========================================
# END OF SOCIAL BOOST API
# ==========================================
