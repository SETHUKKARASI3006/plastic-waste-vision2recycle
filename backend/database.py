"""
SQLite Database Models & Session Management for Plastic Waste Classifier
"""

import os
from datetime import datetime
from sqlalchemy import create_engine, Column, Integer, String, Float, Boolean, DateTime, Text
from sqlalchemy.orm import declarative_base, sessionmaker

DB_PATH = os.path.join(os.path.dirname(__file__), "plastic_ai.db")
DATABASE_URL = f"sqlite:///{DB_PATH}"

engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, default="SIH Eco User")
    email = Column(String, unique=True, index=True, default="user@sih2026.in")
    created_at = Column(DateTime, default=datetime.utcnow)

class Upload(Base):
    __tablename__ = "uploads"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, default=1)
    filename = Column(String)
    date = Column(DateTime, default=datetime.utcnow)

class ScanResult(Base):
    __tablename__ = "results"
    id = Column(Integer, primary_key=True, index=True)
    plastic_type = Column(String, index=True)
    object_name = Column(String)
    confidence = Column(Float)
    weight_grams = Column(Float, default=25.0)
    recyclable = Column(Boolean)
    decomposition_time = Column(Integer)
    carbon_saved_kg = Column(Float)
    sustainability_score = Column(Float)
    disposal_recommendation = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)

class RecyclingCenter(Base):
    __tablename__ = "recycling_centers"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    city = Column(String, index=True)
    lat = Column(Float)
    lng = Column(Float)
    address = Column(String)
    accepted_plastics = Column(String) # Comma separated
    phone = Column(String)
    hours = Column(String)

def init_db():
    Base.metadata.create_all(bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
