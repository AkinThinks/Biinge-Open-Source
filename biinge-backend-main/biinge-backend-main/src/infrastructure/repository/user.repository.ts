import { Injectable } from '@nestjs/common';
import { PrismaService } from '../drivers';
import { UserRepository } from 'src/domain/repositories';
import { UserM, TempAuthM } from 'src/domain/model/users';
import { RegisterDto, RegisterTempDto } from '../features';

@Injectable()
export class UserRepositoryImp implements UserRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async createTempUser(data: RegisterTempDto): Promise<TempAuthM> {
    const user = await this.prismaService.tempAuth.findUnique({
      where: { email: data.email },
    });
    if (user) {
      return await this.prismaService.tempAuth.update({
        where: { email: data.email },
        data: { passcode: data.passcode },
      });
    }
    return this.prismaService.tempAuth.create({
      data: {
        email: data.email,
        passcode: data.passcode,
      },
    });
  }

  async createUser(data: RegisterDto): Promise<UserM> {
    const user = await this.prismaService.user.findUnique({
      where: { email: data.email },
    });
    if (user) {
      return await this.prismaService.user.update({
        where: { email: user.email },
        data: { updatedAt: new Date() },
      });
    }
    return await this.prismaService.user.create({
      data: {
        email: data.email,
        lastLogin: new Date(),
        updatedAt: new Date(),
      },
    });
  }

  getTempUserByEmail(email: string) {
    return this.prismaService.tempAuth.findUnique({ where: { email } });
  }

  getUserByEmail(email: string) {
    return this.prismaService.user.findUnique({ where: { email } });
  }

  async deleteTempUser(email: string) {
    await this.prismaService.tempAuth.delete({ where: { email } });
  }

  toModel(data: TempAuthM): TempAuthM {
    return new TempAuthM(data);
  }
}
