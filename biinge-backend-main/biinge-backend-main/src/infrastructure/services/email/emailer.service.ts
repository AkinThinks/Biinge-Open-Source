import { Injectable } from '@nestjs/common';
import { RegisterOtpContext, SubscribeOtpContext } from './email.dto';
import { TemplateService } from './template.service';
import { EmailSenderService } from './email.service';

@Injectable()
export class EmailService {
  constructor(
    private readonly mail: EmailSenderService,
    private readonly template: TemplateService,
  ) { }

  async sendRegisterOtp(email: string, context: RegisterOtpContext) {
    await this.mail.send({
      to: email,
      subject: 'Verify your email',
      message: await this.template.createMessage('register', context),
    });
  }

  async sendConfirmSubscription(email: string, context: SubscribeOtpContext) {
    await this.mail.send({
      to: email,
      subject: 'Welcome to MyBiinge Newsletter',
      message: await this.template.createMessage('subscribe', context),
    });
  }
}
