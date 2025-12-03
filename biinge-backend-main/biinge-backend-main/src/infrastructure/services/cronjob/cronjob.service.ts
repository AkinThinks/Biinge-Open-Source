import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { ExceptionsService } from 'src/infrastructure/exceptions';
import { YoutubePubsubService } from 'src/infrastructure/features';
import { LoggerService } from 'src/infrastructure/logger';

@Injectable()
export class CronjobService {
    constructor(
        @Inject(forwardRef(() => YoutubePubsubService))
        private readonly youtubePubsubService: YoutubePubsubService,
        private readonly loggerService: LoggerService,
    ) { }

    @Cron(CronExpression.EVERY_DAY_AT_NOON)
    async checkAndResubscribeOldSubscriptions() {
        try {
            this.loggerService.log('Starting to fetch old subscriptions');
            const oldSubscriptions = await this.youtubePubsubService.getAllSubscriptionsOlderThanNDays(7);

            this.loggerService.log(`Fetched ${oldSubscriptions.length} old subscriptions`);

            const resubscribePromises = oldSubscriptions.map(subscription => {
                this.loggerService.log(`Resubscribing to channel ${subscription.channelId} for user ${subscription.userId}`);
                return this.youtubePubsubService.subscribeToChannel({ channelId: subscription.channelId, userId: subscription.userId })
                    .then(() => {
                        this.loggerService.log(`Successfully resubscribed to channel ${subscription.channelId} for user ${subscription.userId}`);
                    });
            });

            await Promise.all(resubscribePromises);
        } catch (error) {
            this.loggerService.error(`Failed to resubscribe old subscriptions. Error: ${error}`);
            throw error;
        }
    }

}
