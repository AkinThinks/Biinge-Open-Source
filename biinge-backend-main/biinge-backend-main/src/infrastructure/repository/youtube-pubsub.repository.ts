import { Injectable } from '@nestjs/common';
import { PrismaService } from '../drivers';
import { Prisma } from '@prisma/client';
import { LoggerService } from '../logger';

@Injectable()
export class YouTubePubSubRepository {

    constructor(
        private readonly prismaService: PrismaService,
        private readonly logger: LoggerService
    ) {
        this.logger.setContext('YoutubePubSubRepository');
    }

    async createSubscription(data: Prisma.YoutubeSubscriptionUncheckedCreateInput) {
        try {
            const existingSubscription = await this.prismaService.youtubeSubscription.findUnique({ where: { channelId: data.channelId } });
            if (existingSubscription) {
                return await this.prismaService.youtubeSubscription.update({
                    where: { channelId: data.channelId },
                    data: { ...data, updatedAt: new Date() },
                });
            } else {
                return await this.prismaService.youtubeSubscription.create({ data });
            }
        } catch (error) {
            this.logger.error('Failed to create or update subscription', error);
            throw error;
        }
    }

    async getSubscriptionByChannelId(channelId: string) {
        try {
            const existingSubscription = await this.prismaService.youtubeSubscription.findUnique({ where: { channelId } });
            if (existingSubscription) {
                return await this.prismaService.youtubeSubscription.update({
                    where: { channelId },
                    data: { updatedAt: new Date() },
                });
            } else {
                return null;
            }
        } catch (error) {
            this.logger.error('Failed to get or update subscription by channel ID', error.stack);
            throw error;
        }
    }

    async getAllSubscriptions() {
        try {
            return await this.prismaService.youtubeSubscription.findMany();
        } catch (error) {
            this.logger.error('Failed to get all subscriptions', error.stack);
            throw error
        }
    }

    async deleteSubscriptionByUserId(userId: string): Promise<void> {
        try {
            await this.prismaService.youtubeSubscription.delete({ where: { userId } });
        } catch (error) {
            this.logger.error('Failed to delete subscription by user ID', error.stack);
            throw error
        }
    }

    async getAllSubscriptionsOlderThanNDays(n: number) {
        /**
         * Calculates the date n days ago from the current date.
         * This is used to filter subscriptions older than n days.
         * 
         * @remarks
         * The calculation is done by subtracting n days worth of milliseconds
         * from the current timestamp.
         * 
         * @param n The number of days to look back
         * @returns A Date object representing n days ago from now
         */


        const nDaysAgoEnd = new Date();
        nDaysAgoEnd.setDate(nDaysAgoEnd.getDate() - n);
        nDaysAgoEnd.setHours(23, 59, 59, 999);

        try {
            return await this.prismaService.youtubeSubscription.findMany({
                where: {
                    updatedAt: {
                        lte: nDaysAgoEnd,
                    },
                },
            });
        } catch (error) {
            this.logger.error(`Failed to get subscriptions older than ${n} days`, error.stack);
            throw error;
        }
    }

}
