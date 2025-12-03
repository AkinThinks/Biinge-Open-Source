import { Inject, Injectable } from '@nestjs/common';
import { CreateYoutubePubsubDto, YoutubePubsubSubscribe } from './dto';
import { LoggerService } from 'src/infrastructure/logger';
import { HttpService } from 'src/infrastructure/services';
import { PUBSUB_SUBSCRIBE_URL, YOUTUBE_API_CALLBACK_URL, YOUTUBE_API_LEASE_SECONDS, YOUTUBE_FEED_URL } from 'src/infrastructure/common/constants/youtube';
import { ExceptionsService } from 'src/infrastructure/exceptions';
import { YouTubePubSubRepository } from 'src/infrastructure/repository/youtube-pubsub.repository';
import { NewsletterService } from '../newsletter';
import { AmqpConnection } from '@golevelup/nestjs-rabbitmq';
import { YOUTUBE_EXCHANGE, YOUTUBE_ROUTING_KEY } from 'src/infrastructure/common/constants/rabbitmq';

/**
 * Service for managing YouTube PubSub subscriptions.
 */
@Injectable()
export class YoutubePubsubService {

    constructor(
        private readonly loggerService: LoggerService,
        @Inject('CustomHttpService')
        private readonly httpService: HttpService,
        private readonly exceptionService: ExceptionsService,
        private readonly youtubePubsubRepository: YouTubePubSubRepository,
        private readonly ampqConnection: AmqpConnection
    ) {

    }

    /**
     * Creates a new YouTube PubSub subscription.
     * @param createYoutubePubsubDto - Data transfer object for creating a subscription.
     * @returns A message indicating the action.
     */
    create(createYoutubePubsubDto: CreateYoutubePubsubDto) {
        // Logic to handle the creation
        return 'This action adds a new youtube pubsub';
    }

    /**
     * Subscribes a user to a YouTube channel.
     * @param channelId - The ID of the YouTube channel.
     * @param userId - The ID of the user subscribing.
     * @returns The response from the subscription request.
     */
    async subscribeToChannel({ channelId, userId }: YoutubePubsubSubscribe) {
        const topicUrl = `${YOUTUBE_FEED_URL}${channelId}`

        const data = new URLSearchParams({
            'hub.mode': 'subscribe',
            'hub.topic': topicUrl,
            'hub.callback': YOUTUBE_API_CALLBACK_URL,
            'hub.verify': 'async',
            'hub.verify_token': "secret",
            'hub.lease_seconds': `${YOUTUBE_API_LEASE_SECONDS}`,  // Optional: Lease time (10 days max)
        });

        try {
            const response = await this.httpService.post(PUBSUB_SUBSCRIBE_URL, data);

            await this.youtubePubsubRepository.createSubscription({ userId, channelId })

            return response.data;
        } catch (error) {
            this.loggerService.error('Subscription failed', error);
            throw this.exceptionService.internalServerErrorException({
                message: 'Failed to subscribe to channel',
                code_error: 500
            });
        }
    }

    /**
     * Unsubscribes a user from a YouTube channel.
     * @param userId - The ID of the user unsubscribing.
     * @param channelId - The ID of the YouTube channel.
     * @returns The response from the unsubscription request.
     */
    async unsubscribeFromChannel(userId: string, channelId: string) {
        const topicUrl = `https://www.youtube.com/xml/feeds/videos.xml?channel_id=${channelId}`;

        const data = new URLSearchParams({
            'hub.mode': 'unsubscribe',
            'hub.topic': topicUrl,
            'hub.callback': YOUTUBE_API_CALLBACK_URL,
            'hub.verify': 'async',
            'hub.verify_token': "secret",
        });

        try {
            const response = await this.httpService.post(PUBSUB_SUBSCRIBE_URL, data);

            await this.youtubePubsubRepository.deleteSubscriptionByUserId(userId)


            return response.data;
        } catch (error) {
            this.loggerService.error('Unsubscription failed', error);
            throw this.exceptionService.internalServerErrorException({
                message: 'Failed to unsubscribe from channel',
                code_error: 500
            });
        }
    }

    /**
     * Processes notifications for new videos.
     * @param notification - The notification data from YouTube.
     */
    async processNewVideo(notification: any) {
        try {
            // Extract video details from the notification
            const entries = notification.feed.entry;

            this.loggerService.log("New entries from YouTube",)

            if (Array.isArray(entries)) {
                entries.forEach(async (entry) => {
                    const videoId = entry['yt:videoId'];
                    const channelId = entry['yt:channelId'];

                    await this.ampqConnection.publish(YOUTUBE_EXCHANGE, YOUTUBE_ROUTING_KEY, { videoId: videoId.toString(), channelId: channelId.toString() })

                    // const subscription = await this.youtubePubsubRepository.getSubscriptionById(channelId.toString())

                    // await this.newsletterService.generateNewsletter({ videoId: videoId.toString(), userId: subscription.userId })

                    // this.loggerService.log(`Newsletter generated for video ${videoId} and channel ${channelId}`)
                });
            }
        } catch (error) {
            this.loggerService.error('Error processing new video', error);
            throw this.exceptionService.internalServerErrorException({
                message: 'Failed to process new video',
                code_error: 500
            });
        }
    }

    /**
     * Retrieves all subscriptions older than a specified number of days.
     * @param n - The number of days.
     * @returns A list of subscriptions older than n days.
     */
    async getAllSubscriptionsOlderThanNDays(n: number) {
        try {
            return await this.youtubePubsubRepository.getAllSubscriptionsOlderThanNDays(n);
        } catch (error) {
            this.loggerService.error('Failed to get subscriptions older than N days', error);
            throw this.exceptionService.internalServerErrorException({
                message: 'Failed to retrieve old subscriptions',
                code_error: 500
            });
        }
    }
}