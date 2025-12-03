import { Controller, Post, Body, Get, Query, Res, HttpStatus, Delete, Param } from '@nestjs/common';
import { YoutubePubsubService } from './youtube-pubsub.service';
import { CreateYoutubePubsubDto } from './dto';
import { Response } from 'express';
import { CurrentUser } from 'src/infrastructure/common';
import { UserM } from 'src/domain/model/users';

@Controller('youtube-pubsub')
export class YoutubePubsubController {
    constructor(private readonly youtubePubsubService: YoutubePubsubService) { }

    @Post()
    create(
        @CurrentUser() user: UserM,
        @Body() createYoutubePubsubDto: CreateYoutubePubsubDto
    ) {
        return this.youtubePubsubService.subscribeToChannel({ ...createYoutubePubsubDto, userId: user.id });
    }

    @Get("/callback")
    verifySubscription(
        @Query('hub.mode') mode: string,
        @Query('hub.challenge') challenge: string,
        @Query('hub.verify_token') token: string,
        @Res() res: Response
    ) {
        if (mode === "subscribe" && challenge) {
            return res.status(HttpStatus.OK).send(challenge);
        }

        if (mode === "unsubscribe") {
            return res.status(HttpStatus.OK).send(challenge);
        }
        return res.status(400).send("Invalid request");
    }

    @Delete(':channelId')
    unsubscribeFromChannel(
        @CurrentUser() user: UserM,
        @Param('channelId') channelId: string
    ) {
        return this.youtubePubsubService.unsubscribeFromChannel(user.id, channelId);
    }

    @Post("/callback")
    handleNewYoutubeVideoNotification(@Body() body: any, @Res() res: Response) {

        this.youtubePubsubService.processNewVideo(body);

        return res.status(HttpStatus.OK).send('Notification received');
    }


}