import { Module } from '@nestjs/common';
import { RabbitMQService } from './rabbitmq.service';
import { RabbitMQModule as GolevelupRabbitMQModule } from '@golevelup/nestjs-rabbitmq';
import { YOUTUBE_EXCHANGE, YOUTUBE_QUEUE, YOUTUBE_ROUTING_KEY } from 'src/infrastructure/common/constants/rabbitmq';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { NewsletterModule, YoutubePubsubModule } from 'src/infrastructure/features';
import { LoggerModule } from 'src/infrastructure/logger';

@Module({
    imports: [
        ConfigModule.forRoot(), // Make sure this is imported if you're using environment variables
        GolevelupRabbitMQModule.forRootAsync(GolevelupRabbitMQModule, {
            imports: [ConfigModule],
            useFactory: async (configService: ConfigService) => ({
                exchanges: [
                    {
                        name: YOUTUBE_EXCHANGE,
                        type: 'topic',
                    },
                ],
                uri: configService.get<string>('RABBIT_MQ_URL'),
                connectionInitOptions: { wait: false },
                enableControllerDiscovery: true,
                channels: {
                    'youtube-channel-events': {
                        prefetchCount: 10,
                    },
                },
                queues: [
                    {
                        name: YOUTUBE_QUEUE,
                        exchange: YOUTUBE_EXCHANGE,
                        routingKey: YOUTUBE_ROUTING_KEY,
                    },
                ],
            }),
            inject: [ConfigService],
        }),
        NewsletterModule,
        LoggerModule,
        YoutubePubsubModule
    ],
    providers: [RabbitMQService],
    exports: [RabbitMQService, GolevelupRabbitMQModule],
})
export class RabbitMQModule { }
