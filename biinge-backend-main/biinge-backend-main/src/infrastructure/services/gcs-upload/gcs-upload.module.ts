import { Module } from '@nestjs/common';
import { GCSUploadService } from './gcs-upload.service';
import { HttpModule } from '../http/http.module';
import { ExceptionsModule } from 'src/infrastructure/exceptions/exceptions.module';

@Module({
  imports: [
    ExceptionsModule,
    HttpModule.forFeature({
      serviceName: 'CustomHttpService',
      config: {
        enableLogging: true,
      },
    }),
  ],
  providers: [GCSUploadService],
  exports: [GCSUploadService],
})
export class GCSUploadModule {}
