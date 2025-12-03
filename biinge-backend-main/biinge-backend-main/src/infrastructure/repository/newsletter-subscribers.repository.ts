import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../drivers';
import { Prisma } from '@prisma/client';
import { LoggerService } from '../logger';
import { paginate } from '../common';

@Injectable()
export class NewsletterSubscribersRepository {

    constructor(private readonly prismaService: PrismaService, private readonly logger: LoggerService) {
        this.logger.setContext('NewsletterSubscribersRepository');
    }

    async createSubscriber(data: Prisma.NewsletterSubscribersUncheckedCreateInput) {
        try {
            const existingSubscriber = await this.prismaService.newsletterSubscribers.findFirst({ where: { email: data.email } });
            if (existingSubscriber) {
                return existingSubscriber;
            }
            const subscriber = await this.prismaService.newsletterSubscribers.create({ data });
            this.logger.log(`Subscriber created: ${subscriber.id}`);
            return subscriber;
        } catch (error) {
            this.logger.error('Error creating subscriber', error);
            throw error; // Rethrow the error for further handling
        }
    }

    async getSubscriberById(id: string) {
        try {
            const subscriber = await this.prismaService.newsletterSubscribers.findUnique({ where: { id } });
            if (!subscriber) {
                throw new NotFoundException(`Subscriber with id ${id} not found`);
            }
            return subscriber;
        } catch (error) {
            this.logger.error(`Error retrieving subscriber with id ${id}`, error);
            throw error;
        }
    }

    async getSubscribersByUserId(userId: string, { page, threshold }: { page?: number, threshold?: number }) {
        try {
            const { skip, take } = paginate(page, threshold);
            const [subscribers, total] = await this.prismaService.$transaction([
                this.prismaService.newsletterSubscribers.findMany({ where: { userId }, skip, take }),
                this.prismaService.newsletterSubscribers.count({ where: { userId } }),
            ]);

            const meta = {
                total,
                page,
                threshold: take,
                totalPages: Math.ceil(total / take),
            }
            this.logger.log(`Retrieved ${subscribers.length} subscribers for userId ${userId}`);
            return { subscribers, meta };
        } catch (error) {
            this.logger.error(`Error retrieving subscribers for userId ${userId}`, error);
            throw error;
        }
    }

    async updateSubscriber(id: string, data: Prisma.NewsletterSubscribersUpdateInput) {
        try {
            const subscriber = await this.prismaService.newsletterSubscribers.update({ where: { id }, data });
            this.logger.log(`Subscriber updated: ${subscriber.id}`);
            return subscriber;
        } catch (error) {
            this.logger.error(`Error updating subscriber with id ${id}`, error);
            throw error;
        }
    }

    async deleteSubscriber(userId: string, userEMail: string) {
        try {
            const subscriber = await this.prismaService.newsletterSubscribers.findFirst({ where: { userId, email: userEMail } });
            if (!subscriber) {
                throw new NotFoundException(`Subscriber with email ${userEMail} not found`);
            }
            const deletedSubscriber = await this.prismaService.newsletterSubscribers.delete({ where: { id: subscriber.id } });
            this.logger.log(`Subscriber deleted: ${deletedSubscriber.id}`);
            return deletedSubscriber;
        } catch (error) {
            this.logger.error(`Error deleting subscriber with email ${userEMail}`, error);
            throw error;
        }
    }

    async getAllSubscribers() {
        try {
            return await this.prismaService.newsletterSubscribers.findMany();
        } catch (error) {
            this.logger.error('Error retrieving all subscribers', error);
            throw error;
        }
    }

    async createBulk(subscribers: Prisma.NewsletterSubscribersUncheckedCreateInput[]) {
        try {
            const createdSubscribers = await this.prismaService.newsletterSubscribers.createMany({
                data: subscribers,
                skipDuplicates: true,
            });
            this.logger.log(`Bulk created ${createdSubscribers.count} subscribers`);
            return createdSubscribers;
        } catch (error) {
            this.logger.error('Error bulk creating subscribers', error);
            throw error;
        }
    }

    async createSubscriberSegment(data: Prisma.SubscriberSegmentUncheckedCreateInput) {
        try {
            const subscriberSegment = await this.prismaService.subscriberSegment.create({ data });
            this.logger.log(`Subscriber segment created: ${subscriberSegment.id}`);
            return subscriberSegment;
        } catch (error) {
            this.logger.error('Error creating subscriber segment', error);
            throw error;
        }
    }

    async getSubscriberSegmentById(id: string) {
        try {
            const subscriberSegment = await this.prismaService.subscriberSegment.findUnique({ where: { id } });
            if (!subscriberSegment) {
                throw new NotFoundException(`Subscriber segment with id ${id} not found`);
            }
            return subscriberSegment;
        } catch (error) {
            this.logger.error(`Error retrieving subscriber segment with id ${id}`, error);
            throw error;
        }
    }

    async updateSubscriberSegment(id: string, data: Prisma.SubscriberSegmentUpdateInput) {
        try {
            const subscriberSegment = await this.prismaService.subscriberSegment.update({ where: { id }, data });
            this.logger.log(`Subscriber segment updated: ${subscriberSegment.id}`);
            return subscriberSegment;
        } catch (error) {
            this.logger.error(`Error updating subscriber segment with id ${id}`, error);
            throw error;
        }
    }

    async deleteSubscriberSegment(id: string) {
        try {
            const subscriberSegment = await this.prismaService.subscriberSegment.delete({ where: { id } });
            this.logger.log(`Subscriber segment deleted: ${subscriberSegment.id}`);
            return subscriberSegment;
        } catch (error) {
            this.logger.error(`Error deleting subscriber segment with id ${id}`, error);
            throw error;
        }
    }

    async getSubscriberSegmentsByUserId(userId: string, { page, threshold }: { page?: number, threshold?: number }) {
        try {
            const { skip, take } = paginate(page, threshold);
            const [subscriberSegments, total] = await this.prismaService.$transaction([
                this.prismaService.subscriberSegment.findMany({ where: { userId }, skip, take }),
                this.prismaService.subscriberSegment.count({ where: { userId } }),
            ]);

            const meta = {
                total,
                page,
                threshold: take,
                totalPages: Math.ceil(total / take),
            }
            this.logger.log(`Retrieved ${subscriberSegments.length} subscriber segments for userId ${userId}`);
            return { subscriberSegments, meta };
        } catch (error) {
            this.logger.error(`Error retrieving subscriber segments for userId ${userId}`, error);
            throw error;
        }
    }

    async addSubscribersToSegment({ segmentId, emails, userId }: { segmentId: string, emails: string[], userId: string }) {
        try {
            const subscriberSegment = await this.prismaService.newsletterSubscribers.createMany({
                data: emails.map(email => ({ email, userId, segmentId })),
                skipDuplicates: true,
            });
            this.logger.log(`Added ${emails.length} subscribers to segment ${segmentId}`);
            return subscriberSegment;
        } catch (error) {
            this.logger.error(`Error adding subscribers to segment ${segmentId}`, error);
            throw error;
        }
    }

    async removeSubscribersFromSegment({ segmentId, emails, userId }: { segmentId: string, emails: string[], userId: string }) {
        try {
            const subscriberSegment = await this.prismaService.newsletterSubscribers.deleteMany({
                where: { email: { in: emails }, userId, segmentId },
            });
            this.logger.log(`Removed ${emails.length} subscribers from segment ${segmentId}`);
            return subscriberSegment;
        } catch (error) {
            this.logger.error(`Error removing subscribers from segment ${segmentId}`, error);
            throw error;
        }
    }

}
