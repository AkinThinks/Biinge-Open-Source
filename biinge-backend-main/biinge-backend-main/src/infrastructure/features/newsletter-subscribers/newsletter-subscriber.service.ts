import { Injectable } from '@nestjs/common';
import { ExceptionsService } from 'src/infrastructure/exceptions';
import { LoggerService } from 'src/infrastructure/logger';
import { ICreateNewsletterSubscriber, ICreateSubscriberSegment, IUpdateSubscriberSegment } from './dto/newsletter-subscriber.interface';
import { NewsletterSubscribersRepository } from 'src/infrastructure/repository';
import * as csv from 'csv-parse';
import { CacheService } from 'src/infrastructure/drivers';
import { EmailService } from 'src/infrastructure/services';
import { ConfirmSubscriptionDto } from './dto/newsletter-subscriber.dto';
import { EnvironmentConfigService } from 'src/infrastructure/config';

@Injectable()
export class NewsletterSubscriberService {
    constructor(
        private readonly logger: LoggerService,
        private readonly exceptionService: ExceptionsService,
        private readonly newsletterSubscriberRepository: NewsletterSubscribersRepository,
        private readonly cache: CacheService,
        private readonly mail: EmailService,
        private readonly config: EnvironmentConfigService,
    ) { }

    async createSubscriber(userId: string, data: ICreateNewsletterSubscriber) {
        try {
            // const otp = (await this.createOtp()).toString();
            // await this.cache.set(`subscription-${data.email}`, { passcode: otp, userId }, 60 * 60);
            // this.sendVerificationOtp(data.email, otp)
            const subscriber = await this.newsletterSubscriberRepository.createSubscriber({ email: data.email, userId });
            await this.mail.sendConfirmSubscription(data.email, { link: this.config.getFrontendUrl() });
            return subscriber;
        } catch (error) {
            this.logger.error(error);
            this.exceptionService.internalServerErrorException({
                message: 'Error creating newsletter subscriber',
            });
        }
    }

    getUserSubscribers(userId: string, { page, threshold }: { page?: number, threshold?: number }) {
        try {
            const subscribers = this.newsletterSubscriberRepository.getSubscribersByUserId(userId, { page: +page, threshold: +threshold });
            return subscribers;
        } catch (error) {
            this.logger.error(`Error retrieving newsletter subscribers for user ${userId}`, error);
            this.exceptionService.internalServerErrorException({
                message: 'Error retrieving newsletter subscribers',
            });
        }
    }

    delete(userId: string, userEmail: string) {
        try {
            const subscriber = this.newsletterSubscriberRepository.deleteSubscriber(userId, userEmail);
            return subscriber;
        } catch (error) {
            this.logger.error(`Error deleting newsletter subscriber for user ${userId}`, error);
            this.exceptionService.internalServerErrorException({
                message: 'Error deleting newsletter subscriber',
            });
        }
    }

    async bulkCreate(userId: string, file: Express.Multer.File) {
        try {

            if (file.mimetype !== 'text/csv') {
                this.exceptionService.badRequestException({
                    message: 'Invalid file type',
                });
            }

            const results = await this.parseCsvFile(file);

            const createdSubscribers = [];

            for (const email of results) {
                // const subscriber = await this.newsletterSubscriberRepository.createSubscriber({ userId, email });
                createdSubscribers.push({ email, userId });
            }

            await this.newsletterSubscriberRepository.createBulk(createdSubscribers);
        } catch (error) {
            this.logger.error(`Error bulk creating newsletter subscribers for user ${userId}`, error);
            this.exceptionService.internalServerErrorException({
                message: 'Error bulk creating newsletter subscribers',
            });
        }
    }

    private parseCsvFile(file: Express.Multer.File): Promise<string[]> {
        return new Promise((resolve, reject) => {
            const results: string[] = [];
            csv.parse(file.buffer.toString(), {
                trim: true,
                skip_empty_lines: true
            })
                .on('data', (row) => {
                    results.push(row[0]); // Assuming email is the first column
                })
                .on('end', () => {
                    resolve(results);
                })
                .on('error', (error) => {
                    reject(error);
                });
        });
    }

    async createOtp() {
        const otp = Math.floor(1000 + Math.random() * 9000);
        this.logger.log(`The OTP ${otp} have been created.`);
        return otp;
    }

    async createEmailListSegment(userId: string, data: ICreateSubscriberSegment) {
        try {
            const subscriberSegment = await this.newsletterSubscriberRepository.createSubscriberSegment({ userId, ...data });
            return subscriberSegment;
        } catch (error) {
            this.logger.error(`Error creating subscriber segment for user ${userId}`, error);
            this.exceptionService.internalServerErrorException({
                message: 'Error creating subscriber segment',
            });
        }
    }

    async updateEmailListSegment(userId: string, segmentId: string, data: IUpdateSubscriberSegment) {
        try {
            const subscriberSegment = await this.newsletterSubscriberRepository.updateSubscriberSegment(segmentId, data);
            return subscriberSegment;
        } catch (error) {
            this.logger.error(`Error updating subscriber segment for user ${userId}`, error);
            this.exceptionService.internalServerErrorException({
                message: 'Error updating subscriber segment',
            });
        }
    }

    async getEmailListSegmentsByUserId(userId: string, { page, threshold }: { page?: number, threshold?: number }) {
        try {
            const subscriberSegments = await this.newsletterSubscriberRepository.getSubscriberSegmentsByUserId(userId, { page: +page, threshold: +threshold });
            return subscriberSegments;
        } catch (error) {
            this.logger.error(`Error retrieving subscriber segments for user ${userId}`, error);
            this.exceptionService.internalServerErrorException({
                message: 'Error retrieving subscriber segments',
            });
        }
    }

    async deleteEmailListSegment(userId: string, segmentId: string) {
        try {
            const subscriberSegment = await this.newsletterSubscriberRepository.deleteSubscriberSegment(segmentId);
            return subscriberSegment;
        } catch (error) {
            this.logger.error(`Error deleting subscriber segment for user ${userId}`, error);
            this.exceptionService.internalServerErrorException({
                message: 'Error deleting subscriber segment',
            });
        }
    }

    async addSubscribersToEmailList(userId: string, segmentId: string, emails: string[]) {
        try {
            const subscriberSegment = await this.newsletterSubscriberRepository.addSubscribersToSegment({ segmentId, emails, userId });
            return subscriberSegment;
        } catch (error) {
            this.logger.error(`Error adding subscribers to segment for user ${userId}`, error);
            this.exceptionService.internalServerErrorException({
                message: 'Error adding subscribers to segment',
            });
        }
    }

    async removeSubscribersFromEmailList(userId: string, segmentId: string, emails: string[]) {
        try {
            const subscriberSegment = await this.newsletterSubscriberRepository.removeSubscribersFromSegment({ segmentId, emails, userId });
            return subscriberSegment;
        } catch (error) {
            this.logger.error(`Error removing subscribers from segment for user ${userId}`, error);
            this.exceptionService.internalServerErrorException({
                message: 'Error removing subscribers from segment',
            });
        }
    }
}
