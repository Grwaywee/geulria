"""
문서 임포트 라우터.
다양한 문서 형식을 파싱하여 글리아 블록 모델로 변환한다.

TODO:
- DOCX 파서 (python-docx)
- PDF 파서 (pdfplumber)
- Markdown 파서
- HWP/HWPX 파서 (pyhwp)
- Pages 파서
- 제목/챕터 기준 자동 페이지 분리
- AI 기반 링 구조 추천
"""

from fastapi import APIRouter, UploadFile, File

router = APIRouter()


@router.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    # TODO: 파일 형식 감지 → 적절한 파서 호출 → 블록 모델 변환
    return {
        "filename": file.filename,
        "content_type": file.content_type,
        "pages": [],
        "suggested_rings": [],
    }
