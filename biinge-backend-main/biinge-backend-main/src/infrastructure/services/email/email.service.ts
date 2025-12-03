import { Injectable } from '@nestjs/common';
import { IEmailSenderService, SendEmailDto } from 'src/domain';
import { MailerService } from '@nestjs-modules/mailer';
import Mailgun, { MessageAttachment } from 'mailgun.js';
import * as FormData from 'form-data';
import { EnvironmentConfigService } from 'src/infrastructure/config';

@Injectable()
export class EmailSenderService implements IEmailSenderService {
  constructor(
    private readonly nodeMailer: MailerService,
    private readonly config: EnvironmentConfigService,
  ) { }

  private client = new Mailgun(FormData).client({
    username: 'api',
    key: this.config.getMailgunApiKey(),
  });

  async send(data: SendEmailDto): Promise<void> {
    await this.client.messages.create(this.config.getMailgunDomain(), {
      to: data.to,
      subject: data.subject,
      html: data.message,
      from: `MyBiinge <${this.config.getMailFrom()}>`,
      attachment: data.attachments as unknown as MessageAttachment,
    });
    // await this.nodeMailer.sendMail({
    //   to: data.to,
    //   subject: data.subject,
    //   html: data.message,
    //   attachments: data.attachments,
    // });
  }
}
