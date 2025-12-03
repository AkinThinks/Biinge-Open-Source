import { IsNotEmpty, IsOptional, IsString, IsBoolean } from 'class-validator';

export class CreateLandingPageDto {
  @IsOptional()
  @IsString()
  pageHeader?: string;

  @IsOptional()
  @IsString()
  pageDescription?: string;

  @IsOptional()
  @IsString()
  fileName?: string;

  @IsOptional()
  @IsString()
  fileDescription?: string;

  @IsOptional()
  @IsString()
  fileUrl?: string;

  @IsOptional()
  @IsString()
  brandColor?: string;

  @IsOptional()
  @IsString()
  textColor?: string;

  @IsOptional()
  @IsBoolean()
  useBranding?: boolean;

  @IsOptional()
  @IsString()
  bannerImage?: string;

  @IsOptional()
  @IsString()
  profileImage?: string;
}

export class UpdateLandingPageDto {
  @IsOptional()
  @IsString()
  pageHeader?: string;

  @IsOptional()
  @IsString()
  pageDescription?: string;

  @IsOptional()
  @IsString()
  fileName?: string;

  @IsOptional()
  @IsString()
  fileDescription?: string;

  @IsOptional()
  @IsString()
  fileUrl?: string;

  @IsOptional()
  @IsString()
  brandColor?: string;

  @IsOptional()
  @IsString()
  textColor?: string;

  @IsOptional()
  @IsBoolean()
  useBranding?: boolean;

  @IsOptional()
  @IsString()
  bannar?: string;

  @IsOptional()
  @IsString()
  logo?: string;
}
