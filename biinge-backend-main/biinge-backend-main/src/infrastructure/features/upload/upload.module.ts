import { Module } from '@nestjs/common';
import { UploadController } from './upload.controller';
import { UploadService } from './upload.service';
import { GCSUploadModule } from '../../services/gcs-upload/gcs-upload.module';
import { LoggerService } from 'src/infrastructure/logger';
import { ExceptionsService } from 'src/infrastructure/exceptions';
import { NewsletterSubscribersRepository } from 'src/infrastructure/repository';
import { PrismaService } from 'src/infrastructure/drivers';

@Module({
    imports: [GCSUploadModule],
    controllers: [UploadController],
    providers: [UploadService, LoggerService, ExceptionsService, NewsletterSubscribersRepository, PrismaService],
})
export class UploadModule { }