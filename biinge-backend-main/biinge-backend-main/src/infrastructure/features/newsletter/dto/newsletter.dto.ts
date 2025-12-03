import { IsNotEmpty, IsString } from "class-validator";

export class CreateNewsletterDto {
  @IsString()
  @IsNotEmpty()
  readonly videoId: string;
}

export class Newsletter {
  readonly id: string;
  readonly title: string;
  readonly content: string;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}
