import { Module } from "@nestjs/common";

/**
 * 임포트/익스포트 모듈.
 * 파일 변환은 Python Worker(apps/ai)에 위임한다.
 *
 * TODO:
 * - 파일 업로드 엔드포인트 (multipart)
 * - 임포트 작업 큐 (Bull/Redis)
 * - 익스포트 요청 → Worker → S3 저장 → 다운로드 URL 반환
 * - .gla 파일 생성/파싱
 */
@Module({})
export class ImportExportModule {}
