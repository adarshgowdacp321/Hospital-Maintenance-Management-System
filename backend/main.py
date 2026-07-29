from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.v1.routers import (
    auth,
    users,
    equipment,
    maintenance,
    work_orders,
    complaints,
    technicians,
    inventory,
    reports,
    notifications,
)
from app.core.seed import initialize_demo_data
from app.db.base import Base
from app.db.session import engine, SessionLocal
from sqlalchemy.exc import OperationalError
import logging

app = FastAPI(
    title="Hospital Maintenance & Management System",
    description="Backend API for hospital maintenance workflows",
    version="1.0.0",
)

# CORS FIX
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:4173",
        "http://127.0.0.1:4173",
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def startup_event():
    try:
        Base.metadata.create_all(bind=engine)
    except OperationalError:
        logging.warning(
            "Database unavailable; skipping metadata.create_all. "
            "Start the DB to initialize tables."
        )

    db = SessionLocal()
    try:
        initialize_demo_data(db)
    finally:
        db.close()

app.include_router(auth.router, prefix="/api/v1/auth", tags=["auth"])
app.include_router(users.router, prefix="/api/v1/users", tags=["users"])
app.include_router(equipment.router, prefix="/api/v1/equipment", tags=["equipment"])
app.include_router(maintenance.router, prefix="/api/v1/maintenance", tags=["maintenance"])
app.include_router(work_orders.router, prefix="/api/v1/work-orders", tags=["work-orders"])
app.include_router(complaints.router, prefix="/api/v1/complaints", tags=["complaints"])
app.include_router(technicians.router, prefix="/api/v1/technicians", tags=["technicians"])
app.include_router(inventory.router, prefix="/api/v1/inventory", tags=["inventory"])
app.include_router(reports.router, prefix="/api/v1/reports", tags=["reports"])
app.include_router(notifications.router, prefix="/api/v1/notifications", tags=["notifications"])

@app.get("/")
def root():
    return {"message": "Hospital Maintenance & Management System API Running"}