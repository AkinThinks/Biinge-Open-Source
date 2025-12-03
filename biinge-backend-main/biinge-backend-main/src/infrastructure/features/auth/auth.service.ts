import { Injectable } from '@nestjs/common';
import { UserRepositoryImp } from 'src/infrastructure/repository';
import { EmailService } from 'src/infrastructure/services/email/emailer.service';
import { RegisterTempDto } from './dto/auth-dto.class';
import { IJwtServicePayload, JWTConfig, TokenType } from 'src/domain';
import { JwtTokenService } from 'src/infrastructure/services';
import { EnvironmentConfigService } from 'src/infrastructure/config';
import { ExceptionsService } from 'src/infrastructure/exceptions';
import { RegisterDTO } from 'src/domain/repositories';
import { UserM } from 'src/domain/model/users';
import { LoggerService } from 'src/infrastructure/logger';
import { CacheService } from 'src/infrastructure/drivers';

@Injectable()
export class AuthService {
  constructor(
    private readonly userRepository: UserRepositoryImp,
    private readonly mail: EmailService,
    private readonly jwtTokenService: JwtTokenService,
    private readonly jwtConfig: EnvironmentConfigService,
    private readonly exception: ExceptionsService,
    private readonly cache: CacheService,
    private readonly logger: LoggerService,
  ) { }

  async register(email: string) {
    let type = 'signup';
    const otp = (await this.createOtp(email)).toString();
    const user = await this.getUser(email);
    if (user) {
      type = 'signin';
    }
    this.sendRegisterOtp(email, otp, type);
  }

  async saveUser(data: RegisterDTO) {
    const user = await this.userRepository.createUser(data);
    return user;
  }

  async authenticate(email: string, otp: string) {
    const savedOtp = await this.cache.get(`otp-${email}`);

    if (!savedOtp) {
      throw this.exception.notFoundException({ message: 'Otp not found' });
    }

    if (savedOtp?.toString() !== otp) {
      throw this.exception.unauthorizedException({
        message: 'Passcode does not match',
      });
    }

    let user;

    user = await this.getUser(email);

    if (!user) {
      user = await this.saveUser({ email });
    }

    const accessToken = await this.getAccessToken(email, user.id);
    const refreshToken = await this.getRefreshToken(email, user.id);

    this.cache.del(`otp-${email}`);

    return {
      ...accessToken,
      ...refreshToken,
    };
  }

  getTempUser(email: string) {
    return this.userRepository.getTempUserByEmail(email);
  }

  getUser(email: string) {
    return this.userRepository.getUserByEmail(email);
  }

  async createOtp(email: string) {
    const otp = Math.floor(1000 + Math.random() * 9000);
    await this.cache.set(`otp-${email}`, otp, 60 * 5);
    this.logger.log(`The OTP ${otp} have been created.`);
    return otp;
  }

  async getAccessToken(email: string, id: string) {
    const accessTokenPayload: IJwtServicePayload = {
      email,
      id,
      type: TokenType.ACCESS,
    };
    const access = await this.jwtTokenService.signPayload(
      accessTokenPayload,
      this.jwtConfig.getJwtSecret(),
      this.jwtConfig.getJwtExpirationTime(),
    );
    return {
      access,
      accessExpiresIn: this.jwtConfig.getJwtExpirationTime(),
    };
  }

  async getRefreshToken(email: string, id: string) {
    const refreshTokenPayload: IJwtServicePayload = {
      email,
      id,
      type: TokenType.REFRESH,
    };
    const refresh = await this.jwtTokenService.signPayload(
      refreshTokenPayload,
      this.jwtConfig.getJwtRefreshSecret(),
      this.jwtConfig.getJwtRefreshExpirationTime(),
    );
    return {
      refresh,
      refreshExpiresIn: this.jwtConfig.getJwtRefreshExpirationTime(),
    };
  }

  async validateAccessToken(access: string) {
    const payload = await this.jwtTokenService.validateToken(access);
    if (payload.type !== TokenType.ACCESS) {
      throw this.exception.badRequestException({
        message: 'Invalid token',
      });
    }
    return payload;
  }

  async validateRefreshToken(refresh: string) {
    const payload = await this.jwtTokenService.validateToken(
      refresh,
      this.jwtConfig.getJwtRefreshSecret(),
    );
    if (payload.type !== TokenType.REFRESH) {
      throw this.exception.badRequestException({
        message: 'Invalid token',
      });
    }
    return payload;
  }

  async sendRegisterOtp(email: string, passcode: string, type: string) {
    const link = `${process.env.FRONTEND_URL}/verify?email=${email}&type=signup&passcode=${passcode}`;
    try {
      await this.mail.sendRegisterOtp(email, { passcode, link });
      this.logger.log(`Email has been sent to ${email}`);
    } catch (error) {
      console.error(error);
    }
  }
}
