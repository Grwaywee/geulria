import { Module } from "@nestjs/common";

/**
 * 실시간 협업 모듈.
 *
 * TODO:
 * - HocusPocus WebSocket 서버 연동
 * - Y.js 문서 상태 관리
 * - 협업자 presence (커서 위치, 선택 영역) 브로드캐스트
 * - 기여자 추적 (블록별 author_id 기록)
 */
@Module({})
export class CollaborationModule {}
