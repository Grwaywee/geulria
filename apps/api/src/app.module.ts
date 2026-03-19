import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { DocumentsModule } from "./modules/documents/documents.module";
import { AuthModule } from "./modules/auth/auth.module";
import { CollaborationModule } from "./modules/collaboration/collaboration.module";
import { ImportExportModule } from "./modules/import-export/import-export.module";
import { ChatModule } from "./modules/chat/chat.module";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    AuthModule,
    DocumentsModule,
    CollaborationModule,
    ImportExportModule,
    ChatModule,
  ],
})
export class AppModule {}
