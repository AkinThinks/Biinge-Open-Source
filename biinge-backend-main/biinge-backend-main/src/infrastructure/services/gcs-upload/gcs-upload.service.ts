import { Inject, Injectable, Logger } from '@nestjs/common';
import { Storage } from '@google-cloud/storage';
import * as ytdl from 'ytdl-core';
import * as fs from 'fs';
import { HttpService } from '../http';
import { ExceptionsService } from 'src/infrastructure/exceptions';

@Injectable()
export class GCSUploadService {
  private readonly logger = new Logger(GCSUploadService.name);
  private storage: Storage;
  private bucketName: string;

  constructor(
    @Inject('CustomHttpService')
    private readonly httpService: HttpService,
    private exceptions: ExceptionsService,
  ) {
    const serviceAccountJson = process.env.GCP_SERVICE_ACCOUNT_JSON;
    const credentials = serviceAccountJson ? JSON.parse(serviceAccountJson) : undefined;

    this.storage = new Storage({
      credentials,
      projectId: process.env.GCP_PROJECT_ID,
    });
    this.bucketName = process.env.GCP_BUCKET_NAME; // Make sure to set this in your .env file
  }


  async downloadAndPipeToGCS(
    resourceUrl: string,
    destinationFileName: string,
  ): Promise<void> {
    return new Promise<void>((resolve, reject) => {
      try {
        const file = this.storage
          .bucket(this.bucketName)
          .file(destinationFileName);

        this.httpService
          .get(resourceUrl, { responseType: 'stream' })
          .then((res) => {
            const writeStream = file.createWriteStream({ resumable: false });

            res.data.pipe(writeStream);

            writeStream.on('finish', () => {
              this.logger.log('File uploaded to GCS');
              resolve();
            });

            writeStream.on('error', (error) => {
              this.logger.error('Error uploading to GCS:', error);
              reject(
                this.exceptions.badRequestException({
                  message: 'Something went wrong',
                  code_error: 500,
                }),
              );
            });
          })
          .catch((error) => {
            this.logger.error('Error downloading file:', error);
            reject(
              this.exceptions.badRequestException({
                message: 'Something went wrong',
                code_error: 500,
              }),
            );
          });
      } catch (err) {
        this.logger.error('Failed to initiate download or upload', err);
        reject(
          this.exceptions.badRequestException({
            message: 'Failed to initiate download or upload',
            code_error: 500,
          }),
        );
      }
    });
  }


  async uploadToBucket(file: Express.Multer.File, destinationFileName: string): Promise<string> {
    return new Promise<string>((resolve, reject) => {
      try {
        const bucket = this.storage.bucket(this.bucketName);
        const blob = bucket.file(destinationFileName);
        const blobStream = blob.createWriteStream({
          resumable: false,
        });

        blobStream.on('error', (err) => {
          this.logger.error('Error uploading file to GCS:', err);
          reject(
            this.exceptions.badRequestException({
              message: 'Something went wrong during file upload',
              code_error: 500,
            }),
          );
        });

        blobStream.on('finish', async () => {
          // Make the file public
          // await blob.makePublic();

          // Construct the public URL
          const publicUrl = `https://storage.googleapis.com/${this.bucketName}/${destinationFileName}`;

          this.logger.log(`File uploaded to GCS. Public URL: ${publicUrl}`);
          resolve(publicUrl);
        });

        blobStream.end(file.buffer);
      } catch (err) {
        this.logger.error('Failed to initiate upload', err);
        reject(
          this.exceptions.badRequestException({
            message: 'Failed to initiate file upload',
            code_error: 500,
          }),
        );
      }
    });
  }
}
