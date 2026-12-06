from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse

from app.api.hcp import router as hcp_router
from app.api.interaction import router as interaction_router
from app.api.chat import router as chat_router

from app.database.database import Base, engine
from app.models.hcp import HCP
from app.models.interaction import Interaction

app = FastAPI(title="AI CRM HCP API")

# Create database tables if they do not exist
Base.metadata.create_all(bind=engine)

# --------------------------------------------------
# CORS
# --------------------------------------------------

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:8000",
        "https://ai-crm-hcp-jf6d.vercel.app",
    ],
    
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# --------------------------------------------------
# API ROUTES
# --------------------------------------------------

app.include_router(hcp_router)
app.include_router(interaction_router)
app.include_router(chat_router)


# --------------------------------------------------
# HEALTH CHECK
# --------------------------------------------------

@app.get("/api/health")
def health():
    return {"status": "ok"}


# --------------------------------------------------
# SERVE REACT FRONTEND
# --------------------------------------------------

FRONTEND_DIST = Path(__file__).resolve().parents[2] / "frontend" / "dist"


if FRONTEND_DIST.exists():

    # React static assets
    app.mount(
        "/assets",
        StaticFiles(directory=FRONTEND_DIST / "assets"),
        name="assets",
    )

    # Main React application
    @app.get("/")
    async def serve_frontend():
        return FileResponse(FRONTEND_DIST / "index.html")

    # React Router fallback
    @app.get("/{full_path:path}")
    async def spa_fallback(full_path: str):
        # Never intercept API routes
        if (
            full_path.startswith("api/")
            or full_path.startswith("chat/")
            or full_path.startswith("interactions/")
            or full_path.startswith("hcps/")
        ):
            return {"detail": "Not Found"}

        return FileResponse(FRONTEND_DIST / "index.html")

else:

    @app.get("/")
    def root():
        return {"message": "AI CRM Backend Running 🚀"}