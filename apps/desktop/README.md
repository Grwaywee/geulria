# Geulria Desktop

Tauri v2 기반 데스크톱 앱. 웹 앱(`apps/web`)과 동일한 프론트엔드 코드를 사용한다.

## 구조

```
apps/desktop/
├── src-tauri/         # Rust 네이티브 코드 (Tauri)
│   ├── src/
│   │   └── main.rs
│   ├── Cargo.toml
│   └── tauri.conf.json
└── README.md
```

## 셋업

> Phase 2에서 구현 예정. Tauri v2 CLI를 통해 초기화.

```bash
# Tauri CLI 설치 후
cd apps/desktop
pnpm tauri init
```

## 주요 기능

- 웹 앱과 동일한 캔버스 + 에디터 UI
- 오프라인 편집 (SQLite 로컬 캐시)
- 온라인 복귀 시 Y.js CRDT 자동 병합
- 로컬 .gla 파일 직접 열기/저장
- 자동 업데이트 (Tauri Updater)
