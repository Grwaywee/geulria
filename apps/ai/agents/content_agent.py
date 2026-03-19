"""
콘텐츠 작성 에이전트.
링 맥락 + 주변 페이지를 참고하여 페이지 초안을 생성한다.

TODO:
- 링 맥락 + 주변 페이지 컨텍스트 수집
- LLM 호출: 스트리밍 출력
- 블록 모델로 변환
- 이어 쓰기, 톤 변환, 번역
"""

from fastapi import APIRouter
from fastapi.responses import StreamingResponse
from pydantic import BaseModel

router = APIRouter()


class ContentRequest(BaseModel):
    page_id: str
    ring_context: str
    surrounding_pages: list[dict] | None = None
    action: str = "draft"  # draft, continue, rewrite, translate
    tone: str | None = None
    target_language: str | None = None


@router.post("/generate")
async def generate_content(request: ContentRequest):
    # TODO: LangChain Agent 호출 + 스트리밍 응답
    return {"content": "", "blocks": []}
