import { Injectable } from '@nestjs/common';
import { GCSUploadService } from '../../services/gcs-upload/gcs-upload.service';
import { LoggerService } from 'src/infrastructure/logger';
import { ExceptionsService } from 'src/infrastructure/exceptions';

@Injectable()
export class UploadService {
    constructor(
        private readonly gcsUploadService: GCSUploadService,
        private readonly loggerService: LoggerService,
        private readonly exceptionService: ExceptionsService
    ) {
        this.loggerService.setContext(UploadService.name);
    }

    async uploadFile(file: Express.Multer.File): Promise<string> {
        if (!file) {
            throw this.exceptionService.badRequestException({
                message: 'No file was uploaded',
                code_error: 400,
            });
        }
        const destinationFileName = this.generateDestinationFileName(file.originalname);

        try {
            const fileUrl = await this.gcsUploadService.uploadToBucket(file, destinationFileName);
            this.loggerService.log(`File uploaded successfully: ${destinationFileName}`);
            return fileUrl;
        } catch (error) {
            this.handleUploadError(error, destinationFileName);
        }
    }

    private generateDestinationFileName(originalName: string): string {
        return `uploads/${Date.now()}-${originalName}`;
    }

    private handleUploadError(error: unknown, fileName: string): never {
        this.loggerService.error(`Failed to upload file ${fileName}: ${error}`);
        throw this.exceptionService.internalServerErrorException({
            message: 'Failed to upload file',
            code_error: 500,
        });
    }
}