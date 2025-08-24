from fastapi import FastAPI
from database import Base, engine
import models
from routers import complaints
from fastapi.staticfiles import StaticFiles

app = FastAPI()

# Mount static folder
app.mount("/static", StaticFiles(directory="static"), name="static")

# Create tables automatically (only for dev/prototype phase)
Base.metadata.create_all(bind=engine)

# Root endpoint
@app.get("/")
def root():
    return {"message": "Civic Guardian API running"}

# Include routers
app.include_router(complaints.router)