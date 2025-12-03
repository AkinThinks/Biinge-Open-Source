import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateProfileDto {
  @IsString()
  @IsOptional()
  username?: string;

  @IsNotEmpty()
  @IsString()
  channelName: string;

  @IsOptional()
  @IsString()
  channelDescription?: string;

  @IsOptional()
  @IsString()
  channelId: string;

  @IsOptional()
  @IsString()
  thumbnail?: string;

  @IsOptional()
  @IsString()
  bannerImage?: string;

  @IsOptional()
  @IsString()
  country?: string;

  @IsOptional()
  @IsString()
  brandName?: string;
}

export class UpdateProfileDto {
  @IsString()
  @IsOptional()
  username?: string;

  @IsNotEmpty()
  @IsString()
  channelName: string;

  @IsOptional()
  @IsString()
  channelDescription?: string;


  @IsOptional()
  @IsString()
  thumbnail?: string;

  @IsOptional()
  @IsString()
  bannerImage?: string;

  @IsOptional()
  @IsString()
  country?: string;

  @IsOptional()
  @IsString()
  brandName?: string;
}

export class TrainDto {
  @IsNotEmpty()
  @IsString()
  videoIds: string;
}

export class GetProfileDto {
  @IsNotEmpty()
  @IsString()
  username: string;
}

export class UpdateStyleGuideDto {
  @IsString()
  @IsNotEmpty()
  style: string;

  @IsString()
  @IsOptional()
  channelName?: string;

  @IsString()
  @IsOptional()
  channelDescription?: string;
}

export class GetChannelVideosQueryDto {
  @IsOptional()
  @IsString()
  duration: string;

  @IsNumber()
  @IsOptional()
  max: number;
}
