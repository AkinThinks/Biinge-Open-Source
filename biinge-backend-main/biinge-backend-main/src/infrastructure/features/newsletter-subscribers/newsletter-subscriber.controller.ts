import { Controller, Get, Post, Body, Param, Delete, UseInterceptors, UploadedFile, Query, Patch } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { NewsletterSubscriberService } from './newsletter-subscriber.service';
import { CreateNewsletterSubscriberDto, DeleteNewsletterSubscriberDto, ConfirmSubscriptionDto, CreateSubscriberSegmentDto, AddSubscribersToEmailListDto, UpdateSubscriberSegmentDto } from './dto';
import { CurrentUser } from 'src/infrastructure/common';
import { IJwtLoginPayload } from 'src/domain';

@Controller('subscriber')
export class NewsletterSubscriberController {
    constructor(private readonly subscriberService: NewsletterSubscriberService) { }

    @Post()
    async create(
        @CurrentUser() user: IJwtLoginPayload,
        @Body() createSubscriberDto: CreateNewsletterSubscriberDto
    ) {
        const subscription = await this.subscriberService.createSubscriber(user.id, { ...createSubscriberDto });
        return {
            message: `Subscription sucessfull`,
            subscription
        };
    }

    @Post('subscribe/:userId')
    async subscribeToUser(
        @Param('userId') userId: string,
        @Body() createSubscriberDto: CreateNewsletterSubscriberDto
    ) {
        await this.subscriberService.createSubscriber(userId, { ...createSubscriberDto })
        return {
            message: `Confirmation email sent to ${createSubscriberDto.email}`,
        };
    }

    @Get()
    findAll(@CurrentUser() user: IJwtLoginPayload, @Query() query: { page: number, threshold: number }) {
        return this.subscriberService.getUserSubscribers(user.id, query);
    }

    @Delete(':userId')
    delete(@Param('userId') userId: string, @Body() deleteSubscriberDto: DeleteNewsletterSubscriberDto) {
        return this.subscriberService.delete(userId, deleteSubscriberDto.email);
    }

    @Post('bulk-upload')
    @UseInterceptors(FileInterceptor('file'))
    async bulkUpload(@CurrentUser() user: IJwtLoginPayload, @UploadedFile() file: Express.Multer.File) {
        await this.subscriberService.bulkCreate(user.id, file);


        return { message: "Subscriptions sucessfull" }
    }


    @Get('email-list')
    async getEmailListSegments(
        @CurrentUser() user: IJwtLoginPayload,
        @Query() query: { page: number, threshold: number }
    ) {
        return this.subscriberService.getEmailListSegmentsByUserId(user.id, query);
    }


    @Post('email-list')
    async createEmailListSegment(
        @CurrentUser() user: IJwtLoginPayload,
        @Body() createSubscriberSegmentDto: CreateSubscriberSegmentDto
    ) {
        return this.subscriberService.createEmailListSegment(user.id, createSubscriberSegmentDto);
    }

    @Patch('email-list/:segmentId')
    async updateEmailListSegment(
        @CurrentUser() user: IJwtLoginPayload,
        @Param('segmentId') segmentId: string,
        @Body() updateSubscriberSegmentDto: UpdateSubscriberSegmentDto
    ) {
        const segment = await this.subscriberService.updateEmailListSegment(user.id, segmentId, updateSubscriberSegmentDto);
        return {
            message: "Email list segment updated",
            segment
        }
    }

    @Delete('email-list/:segmentId')
    async deleteEmailListSegment(
        @CurrentUser() user: IJwtLoginPayload,
        @Param('segmentId') segmentId: string
    ) {
        await this.subscriberService.deleteEmailListSegment(user.id, segmentId);
        return {
            message: "Email list segment deleted"
        }
    }

    @Post('email-list/:segmentId')
    async addSubscribersToEmailList(
        @CurrentUser() user: IJwtLoginPayload,
        @Param('segmentId') segmentId: string,
        @Body() addSubscribersToEmailListDto: AddSubscribersToEmailListDto
    ) {
        const subscribers = await this.subscriberService.addSubscribersToEmailList(user.id, segmentId, addSubscribersToEmailListDto.emails);
        return {
            message: `${subscribers.count} Subscribers added to email list`,
            subscribers
        }
    }

    @Delete('email-list/:segmentId/subscribers')
    async removeSubscribersFromEmailList(
        @CurrentUser() user: IJwtLoginPayload,
        @Param('segmentId') segmentId: string,
        @Body() addSubscribersToEmailListDto: AddSubscribersToEmailListDto
    ) {
        const subscribers = await this.subscriberService.removeSubscribersFromEmailList(user.id, segmentId, addSubscribersToEmailListDto.emails);
        return {
            message: `${subscribers.count} Subscribers removed from email list`,
        }
    }


}
