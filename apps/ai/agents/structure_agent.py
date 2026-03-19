"""
구조 설계 에이전트.
사용자 의도를 파악하여 링 + 페이지 트리를 자동 설계한다.

TODO:
- 문서 유형 분류 (사업계획서, 논문, 보고서 등)
- 유형별 구조 템플릿 로드
- LLM 호출: 목적에 맞게 구조 커스터마이징
- 링·페이지 트리를 JSON으로 반환
- 임포트 문서 분석 → 링·페이지 구조 추천
"""

from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()


class StructureRequest(BaseModel):
    prompt: str
    document_type: str | None = None
    existing_content: str | None = None


class StructureResponse(BaseModel):
    rings: list[dict]
    pages: list[dict]


@router.post("/suggest", response_model=StructureResponse)
async def suggest_structure(request: StructureRequest):
    # TODO: LangChain Agent 호출
    return StructureResponse(rings=[], pages=[])
