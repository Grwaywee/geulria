"""
리뷰·개선 에이전트.
문서 전체 또는 페이지 단위로 리뷰하고 개선 제안을 한다.

TODO:
- 문법·맞춤법 검사
- 논리적 흐름 분석
- 요약 생성
- 링 맥락 자동 생성
"""

from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()


class ReviewRequest(BaseModel):
    content: str
    action: str = "review"  # review, summarize, generate_context


@router.post("/analyze")
async def analyze(request: ReviewRequest):
    # TODO: LLM 호출
    return {"suggestions": [], "summary": ""}
