/* eslint-disable @typescript-eslint/no-namespace */
import { API_KEY_HEADER } from '../common';
import { ExceptionsService } from '../exceptions';
import { LoggerService } from '../logger';
import { ApiKeyValidateService } from '../services/api-validate/api-validate.service';
import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

/**
 * This middleware checks if the API Key is valid
 */
@Injectable()
export class ApiMiddleware implements NestMiddleware {
  private logger = new LoggerService(ApiMiddleware.name);

  constructor(
    private readonly validateService: ApiKeyValidateService,
    private readonly exceptions: ExceptionsService,
  ) {}

  private extractApiKeyFromHeader(request: Request): string | undefined {
    return (request.headers[API_KEY_HEADER] as string) || undefined;
  }

  public async use(req: Request, res: Response, next: NextFunction) {
    this.logger.debug('Validating API Key');
    const key = this.extractApiKeyFromHeader(req);
    if (!key) {
      throw this.exceptions.unauthorizedException({
        message: 'Unauthorized access',
      });
    }

    if ((await this.validateService.isValid(key)) == false) {
      throw this.exceptions.unauthorizedException({
        message: 'Invalid API Key',
      });
    }

    this.logger.debug('API Key is valid');
    return next();
  }
}
