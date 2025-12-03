import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterRequestDto, VerifyUserDto } from './dto';
import { ApiBody, ApiOkResponse, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { RegisterResponsePresenter } from './dto/auth.presenter';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @Post('register')
  @ApiBody({ type: RegisterRequestDto })
  @ApiOperation({ summary: 'Register a new user', description: 'Register a new user and send a magic link to their email' })
  @ApiOkResponse({ status: HttpStatus.OK, description: 'Magic link sent to user email', type: RegisterResponsePresenter })
  @HttpCode(HttpStatus.OK)
  async register(@Body() body: RegisterRequestDto): Promise<RegisterResponsePresenter> {
    await this.authService.register(body.email);
    return new RegisterResponsePresenter(`Magic link sent to your email ${body.email}`);
  }

  @Post('authenticate')
  @HttpCode(HttpStatus.OK)
  async verify(@Body() body: VerifyUserDto) {
    const token = await this.authService.authenticate(
      body.email,
      body.passcode,
    );

    return { message: `User authenticated`, token };
  }

  @Post('passcode')
  @HttpCode(HttpStatus.OK)
  async requestPasscode(@Body() body: RegisterRequestDto) {
    await this.authService.register(body.email);
    return { message: `Magic link sent to your email ${body.email}` };
  }
}
