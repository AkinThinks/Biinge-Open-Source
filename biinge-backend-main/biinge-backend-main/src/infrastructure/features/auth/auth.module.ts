import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { UserRepositoryImp } from 'src/infrastructure/repository';
import { CachingModule, PrismaService } from 'src/infrastructure/drivers';
import { EmailModule } from 'src/infrastructure/services/email/email.module';
import { JwtServiceModule } from 'src/infrastructure/services/jwt/jwt.module';
import { ExceptionsModule } from 'src/infrastructure/exceptions/exceptions.module';
import { LoggerModule } from 'src/infrastructure/logger';

@Module({
  imports: [
    EmailModule,
    JwtServiceModule,
    ExceptionsModule,
    CachingModule,
    LoggerModule,
  ],
  controllers: [AuthController],
  providers: [AuthService, UserRepositoryImp, PrismaService],
  exports: [AuthService],
})
export class AuthModule {}
