import { Environment } from 'src/domain';
import { plainToClass } from 'class-transformer';
import {
  IsBoolean,
  IsEmail,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  IsUrl,
  validateSync,
} from 'class-validator';

class EnvironmentVariables {
  @IsEnum(Environment)
  NODE_ENV: Environment;
  @IsString()
  APP_NAME: string;
  @IsNumber()
  PORT: number;
  @IsString()
  API_KEY: string;
  @IsString()
  TRANSCRIPT_URL: string;
  @IsString()
  FRONTEND_URL: string;
  @IsString()
  FRONTEND_URLS: string;
  @IsString()
  BACKEND_URL: string;

  // Mail
  @IsString()
  MAIL_HOST: string;
  @IsNumber()
  MAIL_USE_SSL: number;
  @IsNumber()
  MAIL_PORT: number;
  @IsString()
  MAIL_USER: string;
  @IsString()
  MAIL_PASSWORD: string;
  @IsString()
  MAIL_FROM: string;
  @IsString()
  MAILGUN_KEY: string;
  @IsString()
  MAILGUN_DOMAIN: string;

  // jwt
  @IsString()
  JWT_SECRET: string;
  @IsString()
  JWT_EXPIRATION_TIME: string;
  @IsString()
  JWT_REFRESH_TOKEN_SECRET: string;
  @IsString()
  JWT_REFRESH_TOKEN_EXPIRATION_TIME: string;
  @IsString()
  RESET_PASSWORD_SECRET: string;
  @IsString()
  RESET_PASSWORD_EXPIRATION_TIME: string;

  // youtube
  @IsString()
  GCP_API_KEY: string;
  @IsUrl()
  YOUTUBE_BASE_URL: string;
  @IsString()
  GCP_BUCKET_NAME: string;
  @IsString()
  GCP_PROJECT_ID: string;
  @IsString()
  GCP_BUCKET_URL: string;

  // redis
  @IsString()
  @IsOptional()
  REDIS_HOST: string;
  @IsString()
  @IsOptional()
  REDIS_PORT: string;
  @IsString()
  @IsOptional()
  REDIS_PASSWORD: string;
  @IsString()
  @IsOptional()
  REDIS_DB: string;
  @IsNumber()
  @IsOptional()
  REDIS_SSL: number;
  @IsString()
  @IsOptional()
  REDIS_URL: string;

  // rabbitMq
  @IsString()
  RABBIT_MQ_URL: string;
}

export function validate(config: Record<string, unknown>) {
  const validatedConfig = plainToClass(EnvironmentVariables, config, {
    enableImplicitConversion: true,
  });
  const errors = validateSync(validatedConfig, {
    skipMissingProperties: false,
  });

  if (errors.length > 0) {
    throw new Error(errors.toString());
  }
  return validatedConfig;
}
