import { Module } from '@nestjs/common';
import { NewsletterSubscriberController } from './newsletter-subscriber.controller';
import { NewsletterSubscriberService } from './newsletter-subscriber.service';
import { NewsletterSubscribersRepository } from 'src/infrastructure/repository';
import { ExceptionsService } from 'src/infrastructure/exceptions';
import { LoggerService } from 'src/infrastructure/logger';
import { CachingModule, PrismaService } from 'src/infrastructure/drivers';
import { EmailModule } from 'src/infrastructure/services';

@Module({
    imports: [CachingModule, EmailModule],
    controllers: [NewsletterSubscriberController],
    providers: [NewsletterSubscriberService, LoggerService, ExceptionsService, NewsletterSubscribersRepository, PrismaService],
})
export class NewsletterSubscriberModule { }