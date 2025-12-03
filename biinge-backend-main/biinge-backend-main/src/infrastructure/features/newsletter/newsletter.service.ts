import { Injectable } from '@nestjs/common';
import { EnvironmentConfigService } from 'src/infrastructure/config';
import { ExceptionsService } from 'src/infrastructure/exceptions';
import { LoggerService } from 'src/infrastructure/logger';
import { NewsletterRepository } from 'src/infrastructure/repository/newsletter.repository';
import { Newsletter } from './dto/newsletter.dto';
import { GeminiService, PromptGeneratorService } from 'src/infrastructure/services';
import { CreateNewsletter, GenerateNewsletter } from './dto';
import { ProfileService, UserProfileResponse } from '../profile';
import { CacheService } from 'src/infrastructure/drivers';

@Injectable()
export class NewsletterService {
  constructor(
    private readonly envConfigService: EnvironmentConfigService,
    private readonly exceptionService: ExceptionsService,
    private readonly logger: LoggerService,
    private readonly newsletterRepository: NewsletterRepository,
    private readonly gemini: GeminiService,
    private readonly profileService: ProfileService,
    private readonly promptService: PromptGeneratorService,
    private readonly cache: CacheService

  ) { this.logger.setContext('NewsletterService') }

  async generateNewsletter({ videoId, userId }: GenerateNewsletter) {

    try {
      // Gather video context
      const videoContexts = []

      const videos = await this.profileService.getVideos(videoId)

      for (const video of videos.items) {
        const madeForKids = video.status?.madeForKids ?? false;
        const {
          title,
          description = '',

          thumbnails: {
            default: { url },
          },
          tags,
        } = video.snippet;

        const {
          commentCount = 0,
          favoriteCount = 0,
          likeCount = 0,
          viewCount = 0,
        } = video?.statistics;

        const category =
          video?.topicDetails?.topicCategories ?? video.snippet.title;

        this.logger.log('Thumbnail analysis');
        const thumbnailName = `thumbnail-${video.snippet.title}-${new Date().getTime()}.jpg`;
        await this.profileService.downloadAndUploadToGCS(url, thumbnailName);
        const thumbnailAnalysis = await this.profileService.generateText(
          this.promptService.generateThumbnailPrompt(),
          `${this.envConfigService.getGCPBucketUrl()}/${thumbnailName}`,
        );

        this.logger.log('Comment Analysis');
        const comments = await this.profileService.getVideoComments(video.id);
        const mappedComments = comments?.items.map((comment) => {
          const {
            topLevelComment: {
              snippet: { textOriginal, authorDisplayName, likeCount },
            },
          } = comment.snippet;
          return { textOriginal, authorDisplayName, likeCount };
        });

        const commentAnalysis = await this.profileService.generateText(
          this.promptService.generateCommentAnalysisPrompt({
            comments: JSON.stringify(mappedComments),
            thumbnailAnalysis,
          }),
        );

        this.logger.log('Getting transcript');

        const videoTranscript = await this.profileService.getVideoTranscript(
          video.id,
        );

        const data = {
          title,
          description,
          commentCount,
          favoriteCount,
          likeCount,
          viewCount,
          category,
          thumbnailAnalysis,
          madeForKids,
          videoCommentAnalysis: commentAnalysis,
          tags,
          videoTranscript,
        };
        videoContexts.push(data);
      }

      this.logger.log('Getting profile');

      let profile: UserProfileResponse | undefined = undefined;
      const cacheProfile = await this.cache.get(`profile-${userId}`);

      if (cacheProfile) {
        profile = JSON.parse(cacheProfile);
      } else {
        profile = await this.profileService.getProfile(userId);
        await this.cache.set(`profile-${userId}`, JSON.stringify(profile), 60 * 60 * 5)
      }

      let styleGuide: string = '';

      this.logger.log('Getting style guide');
      const cachedStyleGuide = await this.cache.get(`style-guide-${userId}`);
      if (cachedStyleGuide) {
        styleGuide = cachedStyleGuide;
      } else {
        styleGuide = (await this.profileService.getStyleGuide(userId)).style;
        await this.cache.set(`style-guide-${userId}`, styleGuide, 60 * 60 * 5)
      }


      this.logger.log('Generating newsletter');
      const generatedNewsletter = await this.generateText(
        this.promptService.generateSampleNewsletterPrompt({
          channelBannerAnalysis: profile.bannerAnalysis,
          channelThumbnailAnalysis: profile.thumbnailAnalysis,
          channelDescription: profile?.channelDescription,
          channelName: profile.channelName,
          styleGuide,
          videoContexts: JSON.stringify(videoContexts),
        }),
      );

      this.logger.log('Creating newsletter');
      const createdNewsletter = await this.createNewsletter({
        title: videos.items[0].snippet.title ?? 'Newsletter',
        content: generatedNewsletter,
        userId,
        videoId,
      });

      return createdNewsletter
    } catch (error) {
      this.logger.error(`Error generating your newsletter. Error: ${error}`)
      throw this.exceptionService.internalServerErrorException({ message: "Unable to generate your newsletter" })
    }

  }

  async createNewsletter(data: CreateNewsletter) {
    try {
      const newsletter = await this.newsletterRepository.createNewsletter(data);
      return newsletter;
    } catch (error) {
      this.logger.error(error);
      throw this.exceptionService.badRequestException({
        message: 'Failed to create newsletter',
        code_error: 400,
      });
    }
  }

  async getOneNewsletter(id: string) {
    try {
      const newsletter = await this.newsletterRepository.getNewsletterById(id);
      return newsletter;
    } catch (error) {
      this.logger.error(error);
      throw this.exceptionService.internalServerErrorException({
        message: 'Failed to get newsletter by ID',
      });
    }
  }

  async sendNewsletter(newsletterId: string): Promise<void> {
    try {
      const newsletter =
        await this.newsletterRepository.getNewsletterById(newsletterId);
      if (!newsletter) {
        throw this.exceptionService.notFoundException({
          message: 'Newsletter not found',
          code_error: 404,
        });
      }

      // Send newsletter logic here
      // Use this.emailService.sendEmail() to send emails

      this.logger.log(`Newsletter sent: ${newsletterId}`);
    } catch (error) {
      this.logger.error(error);
      throw this.exceptionService.badRequestException({
        message: 'Failed to send newsletter',
        code_error: 400,
      });
    }
  }

  async updateNewsletter(
    newsletterId: string,
    data: Partial<CreateNewsletter>,
  ) {
    try {
      const newsletter = await this.newsletterRepository.updateNewsletter(
        newsletterId,
        data,
      );
      return newsletter;
    } catch (error) {
      this.logger.error(error);
      throw this.exceptionService.badRequestException({
        message: 'Failed to update newsletter',
        code_error: 400,
      });
    }
  }

  async deleteNewsletter(newsletterId: string): Promise<void> {
    try {
      await this.newsletterRepository.deleteNewsletter(newsletterId);
    } catch (error) {
      this.logger.error(error);
      throw this.exceptionService.badRequestException({
        message: 'Failed to delete newsletter',
        code_error: 400,
      });
    }
  }

  async generateText(prompt: string, fileUrl?: string) {
    try {
      const result = await this.gemini.generateText(prompt, fileUrl);
      return result;
    } catch (err) {
      this.logger.log(`Something went wrong, error: ${err}`);
      throw this.exceptionService.badRequestException({
        message: 'Something went wrong',
        code_error: 400,
      });
    }
  }

  async getNewsletterByVideoId(videoId: string) {
    try {
      const newsletters = await this.newsletterRepository.getNewslettersByVideoId(videoId);
      return newsletters;
    } catch (error) {
      this.logger.error(error);
      throw this.exceptionService.internalServerErrorException({
        message: 'Failed to get newsletters by video ID',
        code_error: 500,
      });
    }
  }

  async getAllNewsletters(userId: string, page?: number, threshold?: number) {
    try {
      const { newsletters, meta } = await this.newsletterRepository.getAllNewsletters(userId, { page, threshold });

      return { newsletters, meta };
    } catch (error) {
      this.logger.error(error);
      throw this.exceptionService.internalServerErrorException({
        message: 'Failed to get newsletters',
        code_error: 500,
      });
    }
  }
}
