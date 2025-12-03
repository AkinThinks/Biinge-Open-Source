import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { ProfileModule } from './profile';
import { NewsletterModule } from './newsletter';
import { YoutubePubsubModule } from './youtube-pubsub';
import { NewsletterSubscriberModule } from './newsletter-subscribers';
import { UploadModule } from './upload';

@Module({
  imports: [AuthModule, ProfileModule, NewsletterModule, YoutubePubsubModule, NewsletterSubscriberModule, UploadModule],
})
export class FeaturesModule { }
