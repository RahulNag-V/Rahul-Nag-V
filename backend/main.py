from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from backend.config.settings import settings
from backend.database.database import init_db
import backend.database.models

from backend.api.routes import dashboard, traffic, alerts, analyze, analysis, model

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Initialize the database on startup
    init_db()
    yield
    # Clean up on shutdown if necessary

app = FastAPI(
    title="NetSentinel API",
    description="Backend API for NetSentinel ML-Based Network Traffic Anomaly Detection System",
    version="1.0.0",
    lifespan=lifespan
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(dashboard.router)
app.include_router(traffic.router)
app.include_router(alerts.router)
app.include_router(analyze.router)
app.include_router(analysis.router)
app.include_router(model.router)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("backend.main:app", host="0.0.0.0", port=8000, reload=True)
