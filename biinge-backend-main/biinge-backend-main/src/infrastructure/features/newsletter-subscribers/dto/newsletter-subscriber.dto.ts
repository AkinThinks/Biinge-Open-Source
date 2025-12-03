import { Optional } from '@nestjs/common';
import { IsArray, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateNewsletterSubscriberDto {
    @IsNotEmpty()
    @IsString()
    email: string;
}

export class DeleteNewsletterSubscriberDto {
    @IsNotEmpty()
    @IsString()
    email: string;

    constructor(email: string) {
        this.email = email;
    }
}

export class ConfirmSubscriptionDto {
    @IsNotEmpty()
    @IsString()
    email: string;

}

export class CreateSubscriberSegmentDto {
    @IsNotEmpty()
    @IsString()
    segmentName: string;

    @IsOptional()
    @IsString()
    segmentDescription?: string;
}

export class AddSubscribersToEmailListDto {

    @IsNotEmpty()
    @IsArray()
    emails: string[];
}

export class UpdateSubscriberSegmentDto {
    @Optional()
    segmentName: string;

    @IsOptional()
    segmentDescription?: string;
}