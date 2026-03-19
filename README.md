# Geulria (글리아)

> 캔버스 위에 펼치고, 링으로 엮다.

모든 페이지를 캔버스에 펼쳐놓고, 맥락 링(Context Ring)으로 묶어 문서의 구조를 시각적으로 설계하는 문서 서비스.

## 아키텍처

```
geulria/
├── apps/
│   ├── web/          # Next.js 15 — 웹 프론트엔드
│   ├── api/          # NestJS — 백엔드 API
│   ├── ai/           # FastAPI — AI Agent + 임포트/익스포트
│   └── desktop/      # Tauri v2 — 데스크톱 앱 (Phase 2)
├── packages/
│   ├── shared/       # 공유 타입, 상수
│   ├── editor/       # TipTap 에디터 설정 + 커스텀 확장
│   ├── canvas/       # Konva.js 캔버스 엔진
│   └── gla-format/   # .gla 파일 포맷 파서/작성기
├── turbo.json        # Turborepo 설정
└── pnpm-workspace.yaml
```

## 기술 스택

| 레이어 | 기술 |
|--------|------|
| 웹 프론트엔드 | Next.js 15, TypeScript, Tailwind CSS |
| 캔버스 엔진 | Konva.js (react-konva) |
| 문서 편집기 | TipTap (ProseMirror 기반) |
| 실시간 협업 | Y.js (CRDT) + HocusPocus |
| 상태 관리 | Zustand + Immer |
| 백엔드 API | NestJS (TypeScript) |
| AI 서비스 | FastAPI + LangChain |
| 데스크톱 | Tauri v2 |
| DB | PostgreSQL + MongoDB |
| 파일 저장 | AWS S3 |

## 시작하기

### 요구 사항

- Node.js 20+
- pnpm 9+
- Python 3.11+
- PostgreSQL 16+
- MongoDB 7+
- Redis 7+

### 설치

```bash
# 의존성 설치
pnpm install

# 환경변수 설정
cp .env.example .env
# .env 파일을 편집하여 실제 값 입력

# AI 서비스 의존성 설치
cd apps/ai
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cd ../..
```

### 개발 서버 실행

```bash
# 전체 서비스 (web + api)
pnpm dev

# 개별 서비스
pnpm dev:web    # http://localhost:3000
pnpm dev:api    # http://localhost:4000
pnpm dev:ai     # http://localhost:8000
```

## 핵심 기능

- **캔버스 뷰** — 무한 캔버스에 모든 페이지를 펼쳐서 조망
- **맥락 링** — 라운드 박스로 페이지를 묶어 구조 설계 (다단계 중첩)
- **AI Agent 채팅** — 우측 패널에서 AI와 대화하며 문서 편집
- **기여자 색상** — 누가 어떤 블록을 작성했는지 색상으로 구분
- **실시간 협업** — 여러 사용자 + AI가 동시 편집
- **문서 히스토리** — 사람·AI 모든 변경 이력 추적, 시점별 복원
- **포맷 변환** — DOCX, HWP, PDF 등 임포트/익스포트
- **페이지 템플릿** — 용도별 템플릿으로 빈 페이지 없이 시작
- **`.gla` 포맷** — 구조·채팅·히스토리를 내장하는 독자 파일 형식
