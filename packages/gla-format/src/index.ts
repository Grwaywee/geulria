/**
 * @geulria/gla-format
 *
 * .gla 파일 포맷 파서/작성기.
 * ZIP 기반 컨테이너를 읽고 쓴다.
 *
 * .gla 파일 구조:
 * ├── manifest.json
 * ├── canvas.json
 * ├── rings/
 * ├── pages/
 * ├── contributors/
 * ├── chat/
 * ├── history/
 * ├── templates/
 * ├── assets/
 * ├── styles/
 * └── collaboration/
 *
 * TODO:
 * - JSZip으로 .gla 파일 읽기/쓰기
 * - 매니페스트 검증
 * - 링·페이지·블록 데이터 직렬화/역직렬화
 * - 에셋(이미지) 관리
 * - 채팅·히스토리 직렬화
 * - 기여자 정보 관리
 */

export const GLA_FORMAT_PACKAGE = "@geulria/gla-format";
