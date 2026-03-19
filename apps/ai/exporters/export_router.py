"""
문서 익스포트 라우터.
글리아 블록 모델을 다양한 문서 형식으로 변환·렌더링한다.

TODO:
- DOCX 생성 (python-docx)
- PDF 렌더링 (WeasyPrint)
- Markdown 변환
- HTML 출력
- HWP 생성
- 링 맥락 텍스트 포함/제외 옵션
- 출력 단위 선택 (전체/링별/페이지별)
"""

from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()


class ExportRequest(BaseModel):
    document_id: str
    format: str  # docx, pdf, md, html, hwp
    include_ring_context: bool = False
    export_unit: str = "full"  # full, per_ring, per_page


@router.post("/generate")
async def generate_export(request: ExportRequest):
    # TODO: 블록 모델 → 타겟 포맷 렌더링
    return {"download_url": "", "format": request.format}
