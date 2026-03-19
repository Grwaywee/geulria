import { Controller, Get, Post, Put, Delete, Param, Body } from "@nestjs/common";
import { ApiTags, ApiOperation } from "@nestjs/swagger";
import { DocumentsService } from "./documents.service";

@ApiTags("documents")
@Controller("api/documents")
export class DocumentsController {
  constructor(private readonly documentsService: DocumentsService) {}

  @Post()
  @ApiOperation({ summary: "새 문서 생성" })
  create(@Body() body: { title: string }) {
    return this.documentsService.create(body.title);
  }

  @Get(":id")
  @ApiOperation({ summary: "문서 조회" })
  findOne(@Param("id") id: string) {
    return this.documentsService.findOne(id);
  }

  @Put(":id")
  @ApiOperation({ summary: "문서 업데이트" })
  update(@Param("id") id: string, @Body() body: any) {
    return this.documentsService.update(id, body);
  }

  @Delete(":id")
  @ApiOperation({ summary: "문서 삭제" })
  remove(@Param("id") id: string) {
    return this.documentsService.remove(id);
  }

  @Post(":id/rings")
  @ApiOperation({ summary: "링 추가" })
  addRing(@Param("id") id: string, @Body() body: any) {
    return this.documentsService.addRing(id, body);
  }

  @Post(":id/pages")
  @ApiOperation({ summary: "페이지 추가" })
  addPage(@Param("id") id: string, @Body() body: any) {
    return this.documentsService.addPage(id, body);
  }

  @Get(":id/history")
  @ApiOperation({ summary: "문서 히스토리 조회" })
  getHistory(@Param("id") id: string) {
    return this.documentsService.getHistory(id);
  }
}
