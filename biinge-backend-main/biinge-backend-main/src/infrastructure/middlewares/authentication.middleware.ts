/* eslint-disable @typescript-eslint/no-namespace */
import { IJwtServicePayload } from 'src/domain';
import { timeStringToSeconds } from '../common';
import { EnvironmentConfigService } from '../config';
import { ExceptionsService } from '../exceptions';
import { LoggerService } from '../logger';
import { Injectable, NestMiddleware, Inject } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../features';

declare global {
  namespace Express {
    interface Request {
      user?: IJwtServicePayload;
    }
  }
}

/**
 * This middleware checks if the user is authenticated with a valid token.
 */
@Injectable()
export class AuthenticationMiddleware implements NestMiddleware {
  private logger = new LoggerService(AuthenticationMiddleware.name);

  constructor(
    private readonly authService: AuthService,
    private readonly exceptions: ExceptionsService,
  ) {}

  private extractTokenFromHeader(request: Request): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }

  public async use(req: Request, res: Response, next: NextFunction) {
    const token = this.extractTokenFromHeader(req);
    if (!token) {
      throw this.exceptions.unauthorizedException({
        message: 'Unauthorized',
        code_error: 401,
      });
    }

    try {
      const payload = await this.authService.validateAccessToken(token);
      req.user = payload;
      next();
    } catch (error) {
      this.logger.error(error);
      const message = error.message || 'Unauthorized';
      const status = error.status || 401;
      throw this.exceptions.unauthorizedException({
        message,
        code_error: status,
      });
    }
  }
}

@Injectable()
export class AuthenticationCookieMiddleware implements NestMiddleware {
  private logger = new LoggerService(AuthenticationCookieMiddleware.name);

  constructor(
    private readonly authService: AuthService,
    private readonly exceptions: ExceptionsService,
    private readonly config: EnvironmentConfigService,
  ) {}

  private extractTokenFromCookie(request: Request): string | undefined {
    const token = request.cookies?.token;
    return token;
  }

  private extractRefreshFromCookie(request: Request): string | undefined {
    const token = request.cookies?.refresh;
    return token;
  }

  public async use(req: Request, res: Response, next: NextFunction) {
    const token = this.extractTokenFromCookie(req);
    this.logger.debug(token);
    if (token === undefined) {
      const refresh = this.extractRefreshFromCookie(req);
      this.logger.debug(refresh);
      try {
        if (refresh !== undefined) {
          const payload = await this.authService.validateRefreshToken(token);
          const access = await this.authService.getAccessToken(
            payload.email,
            payload.id,
          );
          res.cookie('token', access.access, {
            httpOnly: true,
            path: '/',
            maxAge: timeStringToSeconds(access.accessExpiresIn) * 1000,
            sameSite: this.config.isDevelopment() ? 'lax' : 'none',
            secure: !this.config.isDevelopment(),
          });
          this.logger.debug(payload);
          req.user = payload;
        }
      } catch (e) {
        this.logger.error(e);
        const message = e.message || 'Unauthorized';
        const status = e.status || 401;
        throw this.exceptions.unauthorizedException({
          message,
          code_error: status,
        });
      }
      next();
      return;
    }

    try {
      const payload = await this.authService.validateAccessToken(token);
      req.user = payload;
      next();
    } catch (error) {
      this.logger.error(error);
      const message = error.message || 'Unauthorized';
      const status = error.status || 401;
      throw this.exceptions.unauthorizedException({
        message,
        code_error: status,
      });
    }
  }
}
