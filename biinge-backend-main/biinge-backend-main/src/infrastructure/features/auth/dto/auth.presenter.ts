import { ApiProperty } from '@nestjs/swagger';

export class RegisterResponsePresenter {
    @ApiProperty({
        example: 'Magic link sent to your email example@email.com',
        description: 'A message confirming that the magic link has been sent',
    })
    message: string;

    constructor(message: string) {
        this.message = message;
    }
}
