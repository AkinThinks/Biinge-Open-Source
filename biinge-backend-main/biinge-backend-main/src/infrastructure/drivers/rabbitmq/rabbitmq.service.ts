import { RabbitSubscribe } from '@golevelup/nestjs-rabbitmq';
import { Injectable } from '@nestjs/common';
import { YOUTUBE_EXCHANGE, YOUTUBE_QUEUE, YOUTUBE_ROUTING_KEY } from 'src/infrastructure/common/constants/rabbitmq';
import { NewsletterService } from 'src/infrastructure/features';
import { LoggerService } from 'src/infrastructure/logger';
import { YouTubePubSubRepository } from 'src/infrastructure/repository/youtube-pubsub.repository';

@Injectable()
export class RabbitMQService {

    constructor(
        private readonly newsletterService: NewsletterService,
        private readonly logger: LoggerService,
        private readonly youtubePubsubRepository: YouTubePubSubRepository
    ) { }

    @RabbitSubscribe({
        exchange: YOUTUBE_EXCHANGE,
        routingKey: YOUTUBE_ROUTING_KEY,
        queue: YOUTUBE_QUEUE,
    })
    async handleYoutubeChannelEvents({ channelId, videoId }: { videoId: string, channelId: string }): Promise<void> {
        this.logger.log("Incoming Event")

        const subscription = await this.youtubePubsubRepository.getSubscriptionByChannelId(channelId.toString())

        if (!subscription) {
            this.logger.error(`Subscription not found for channel ${channelId}`)
            return
        }

        const newsletter = await this.newsletterService.getNewsletterByVideoId(videoId.toString())

        if (newsletter.length > 0) {
            this.logger.log(`Newsletter already exists for video ${videoId}`)
            return
        }

        // Process the newsletter generation asynchronously
        this.newsletterService.generateNewsletter({ videoId: videoId.toString(), userId: subscription.userId })

        // Log the event and return immediately
        this.logger.log(`Newsletter generation initiated for video ${videoId} and channel ${channelId}`)
    }
}
