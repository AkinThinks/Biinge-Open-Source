import { forwardRef, Module } from '@nestjs/common';
import { YoutubePubsubController } from './youtube-pubsub.controller';
import { YoutubePubsubService } from './youtube-pubsub.service';
import { GeminiModule, HttpModule } from 'src/infrastructure/services';
import { LoggerModule } from 'src/infrastructure/logger';
import { ExceptionsModule } from 'src/infrastructure/exceptions/exceptions.module';
import { YouTubePubSubRepository } from 'src/infrastructure/repository/youtube-pubsub.repository';
import { PrismaService, RabbitMQModule } from 'src/infrastructure/drivers';
import { NewsletterModule } from '../newsletter';

@Module({
    imports: [HttpModule, LoggerModule, ExceptionsModule, GeminiModule, forwardRef(() => RabbitMQModule), HttpModule.forFeature({
        serviceName: 'CustomHttpService',
        config: {
            enableLogging: true,
        },
    }),],
    controllers: [YoutubePubsubController],
    providers: [YoutubePubsubService, YouTubePubSubRepository, PrismaService,],
    exports: [YoutubePubsubService, YouTubePubSubRepository]
})
export class YoutubePubsubModule { }