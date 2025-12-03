import { IsNotEmpty, IsString } from "class-validator";


export class CreateYoutubePubsubDto {
    @IsString()
    @IsNotEmpty()
    channelId: string;

    constructor(channelId: string) {
        this.channelId = channelId;
    }
}

export class UnsubscribeYoutubePubsubDto {
    @IsString()
    @IsNotEmpty()
    channelId: string

    constructor(channelId: string) {
        this.channelId = channelId
    }
}