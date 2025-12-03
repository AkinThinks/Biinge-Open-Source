import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Environment, EnvironmentConfig } from '../../domain';

@Injectable()
export class EnvironmentConfigService implements EnvironmentConfig {
  constructor(private configService: ConfigService) { }

  getEnvironment(): Environment {
    return this.configService.get<Environment>('NODE_ENV');
  }

  getApiKey(): string {
    return this.configService.get<string>('API_KEY');
  }

  getAppName(): string {
    return this.configService.get<string>('APP_NAME');
  }

  getPort(): number {
    return this.configService.get<number>('PORT');
  }

  getMailHost(): string {
    return this.configService.get<string>('MAIL_HOST');
  }

  getMailUseSSL(): boolean {
    return this.configService.get<boolean>('MAIL_USE_SSL');
  }

  getMailPort(): number {
    return this.configService.get<number>('MAIL_PORT');
  }

  getMailUser(): string {
    return this.configService.get<string>('MAIL_USER');
  }

  getMailPassword(): string {
    return this.configService.get<string>('MAIL_PASSWORD');
  }

  getMailFrom(): string {
    return this.configService.get<string>('MAIL_FROM');
  }

  getJwtSecret(): string {
    return this.configService.get<string>('JWT_SECRET');
  }

  getJwtExpirationTime(): string {
    return this.configService.get<string>('JWT_EXPIRATION_TIME');
  }

  getJwtRefreshSecret(): string {
    return this.configService.get<string>('JWT_REFRESH_TOKEN_SECRET');
  }

  getJwtRefreshExpirationTime(): string {
    return this.configService.get<string>('JWT_REFRESH_TOKEN_EXPIRATION_TIME');
  }

  isDevelopment(): boolean {
    return this.getEnvironment() === Environment.Development;
  }

  getGCPApiKey(): string {
    return this.configService.get<string>('GCP_API_KEY');
  }

  getGCPBucketName(): string {
    return this.configService.get<string>('GCP_BUCKET_NAME');
  }

  getGCPProjectId(): string {
    return this.configService.get<string>('GCP_PROJECT_ID');
  }

  getGCPRegion(): string {
    return this.configService.get<string>('GCP_REGION') ?? 'us-central1';
  }

  getGCPBucketUrl(): string {
    return this.configService.get<string>('GCP_BUCKET_URL');
  }

  getYoutubeBaseUrl(): string {
    return this.configService.get<string>('YOUTUBE_BASE_URL');
  }

  getSwaggerRoute(): string {
    return this.configService.get<string>('SWAGGER_ROUTE');
  }

  getFrontendUrls(): string {
    return this.configService.get<string>('FRONTEND_URLS');
  }

  getFrontendUrl(): string {
    return this.configService.get<string>('FRONTEND_URL');
  }

  getDefaultAdmin() {
    return {
      username: this.configService.get<string>('DEFAULT_ADMIN_USERNAME'),
      password: this.configService.get<string>('DEFAULT_ADMIN_PASSWORD'),
    };
  }

  getMailgunApiKey(): string {
    return this.configService.get<string>('MAILGUN_KEY');
  }

  getMailgunDomain(): string {
    return this.configService.get<string>('MAILGUN_DOMAIN');
  }

  getRedisHost(): string {
    return this.configService.get<string>('REDIS_HOST');
  }

  getRedisPort(): number {
    return this.configService.get<number>('REDIS_PORT');
  }

  getRedisPassword(): string {
    return this.configService.get<string>('REDIS_PASSWORD');
  }

  getRedisDB(): number {
    return this.configService.get<number>('REDIS_DB');
  }

  getRedisSSL(): boolean {
    return this.configService.get<boolean>('REDIS_SSL');
  }

  getRedisURL(): string {
    return this.configService.get<string>('REDIS_URL');
  }

  getRedisConnectionUrl(): string {
    const redisHost = this.getRedisHost();
    const redisPort = this.getRedisPort();
    const redisPassword = this.getRedisPassword();
    const redisDB = this.getRedisDB();
    const redisSSL = this.getRedisSSL();
    const protocol = redisSSL ? 'rediss' : 'redis';
    const redisURL = this.getRedisURL();

    if (redisURL) {
      return redisURL;
    }

    if (redisPassword) {
      return `${protocol}://${redisPassword}@${redisHost}:${redisPort}/${redisDB}`;
    }
    return `${protocol}://${redisHost}:${redisPort}/${redisDB}`;
  }

  getTranscriptUrl(): string {
    return this.configService.get<string>('TRANSCRIPT_URL');
  }
}
