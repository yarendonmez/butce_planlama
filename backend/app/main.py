"""FastAPI Main Application"""

from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List
import os

from . import models, schemas, crud
from .database import engine, get_db

# Create database tables
models.Base.metadata.create_all(bind=engine)

# FastAPI app
app = FastAPI(
    title=os.getenv("APP_NAME", "Bütçe Planlama API"),
    version=os.getenv("APP_VERSION", "1.0.0"),
    description="FastAPI Backend - Bütçe Planlama Uygulaması",
    docs_url="/docs",
    redoc_url="/redoc"
)

# CORS middleware
cors_origins = os.getenv("CORS_ORIGINS", "http://localhost:3000").split(",")
app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/", tags=["Root"])
async def root():
    """Root endpoint"""
    return {
        "message": "Bütçe Planlama API",
        "version": os.getenv("APP_VERSION", "1.0.0"),
        "docs": "/docs",
        "health": "/health"
    }


@app.get("/health", response_model=schemas.HealthResponse, tags=["Health"])
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "environment": os.getenv("NODE_ENV", "development"),
        "version": os.getenv("APP_VERSION", "1.0.0")
    }


# Items Endpoints
@app.get("/api/items", response_model=List[schemas.ItemResponse], tags=["Items"])
async def read_items(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """Get all items"""
    items = crud.get_items(db, skip=skip, limit=limit)
    return items


@app.get("/api/items/{item_id}", response_model=schemas.ItemResponse, tags=["Items"])
async def read_item(item_id: int, db: Session = Depends(get_db)):
    """Get item by ID"""
    item = crud.get_item(db, item_id)
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")
    return item


@app.post("/api/items", response_model=schemas.ItemResponse, status_code=status.HTTP_201_CREATED, tags=["Items"])
async def create_item(item: schemas.ItemCreate, db: Session = Depends(get_db)):
    """Create new item"""
    return crud.create_item(db, item)


@app.put("/api/items/{item_id}", response_model=schemas.ItemResponse, tags=["Items"])
async def update_item(item_id: int, item: schemas.ItemUpdate, db: Session = Depends(get_db)):
    """Update item"""
    updated_item = crud.update_item(db, item_id, item)
    if not updated_item:
        raise HTTPException(status_code=404, detail="Item not found")
    return updated_item


@app.delete("/api/items/{item_id}", status_code=status.HTTP_204_NO_CONTENT, tags=["Items"])
async def delete_item(item_id: int, db: Session = Depends(get_db)):
    """Delete item"""
    if not crud.delete_item(db, item_id):
        raise HTTPException(status_code=404, detail="Item not found")
    return None

