from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from agents.structure_agent import router as structure_router
from agents.content_agent import router as content_router
from agents.review_agent import router as review_router
from parsers.import_router import router as import_router
from exporters.export_router import router as export_router

app = FastAPI(
    title="Geulria AI Service",
    description="글리아 AI Agent 및 문서 변환 서비스",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:4000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(structure_router, prefix="/ai/structure", tags=["structure"])
app.include_router(content_router, prefix="/ai/content", tags=["content"])
app.include_router(review_router, prefix="/ai/review", tags=["review"])
app.include_router(import_router, prefix="/import", tags=["import"])
app.include_router(export_router, prefix="/export", tags=["export"])


@app.get("/health")
async def health():
    return {"status": "ok", "service": "geulria-ai"}
