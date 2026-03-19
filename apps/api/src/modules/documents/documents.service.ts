import { Injectable } from "@nestjs/common";

@Injectable()
export class DocumentsService {
  // TODO: Prisma(PostgreSQL) + MongoDB 연동

  async create(title: string) {
    return { id: "doc_" + Date.now(), title, createdAt: new Date() };
  }

  async findOne(id: string) {
    return { id, title: "Sample Document" };
  }

  async update(id: string, data: any) {
    return { id, ...data, updatedAt: new Date() };
  }

  async remove(id: string) {
    return { id, deleted: true };
  }

  async addRing(documentId: string, data: any) {
    return { documentId, ringId: "ring_" + Date.now(), ...data };
  }

  async addPage(documentId: string, data: any) {
    return { documentId, pageId: "page_" + Date.now(), ...data };
  }

  async getHistory(documentId: string) {
    return { documentId, entries: [] };
  }
}
