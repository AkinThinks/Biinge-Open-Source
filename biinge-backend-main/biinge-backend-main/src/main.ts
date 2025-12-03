import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';
import { Environment, EnvironmentConfigService, XmlParserMiddleware } from './infrastructure';
import * as cookieParser from 'cookie-parser';
import { FeaturesModule } from './infrastructure/features/feature.module';
import SwaggerInit from './infrastructure/common/swagger/swagger';

async function bootstrap() {
  const logger = new Logger(bootstrap.name);
  const app = await NestFactory.create(AppModule);

  app.use(cookieParser());

  // use xml-to-js parser mmiddleware
  app.use(new XmlParserMiddleware().use)

  const configService = app.get(EnvironmentConfigService);
  const port = configService.getPort() || 3000;
  const mode = configService.getEnvironment();
  const swaggerRoute = configService.getSwaggerRoute();
  const frontendUrls = configService.getFrontendUrls();

  // config swagger
  const modules = [AppModule, FeaturesModule];
  SwaggerInit(app, modules);

  // config cors
  let allowedOrigins: (string | RegExp)[] = [];
  if (mode == Environment.Development) {
    allowedOrigins = [/localhost/, /vercel\.app/];
    app.enableCors({
      origin: allowedOrigins,
      methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
      allowedHeaders: 'Content-Type, Accept, Authorization, x-api-key, refresh',
      credentials: true,
    });
  } else {
    allowedOrigins = [...allowedOrigins, ...frontendUrls.split(',')];
    app.enableCors({
      origin: allowedOrigins,
      methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
      allowedHeaders: 'Content-Type, Accept, Authorization, x-api-key, refresh',
      credentials: true,
    });
  }

  await app.listen(port);

  logger.log(`Server running on port ${port}.\nUrl: ${await app.getUrl()}`);
  logger.log(`Swagger running on: ${await app.getUrl()}/${swaggerRoute}`);
}
bootstrap();
