import { Body, Controller, Get, Param, Post, Patch, Query, Delete } from '@nestjs/common';
import {
  CreateProfileDto,
  CreateProfile,
  TrainDto,
  UserProfileResponse,
  UpdateStyleGuideDto,
  GetChannelVideosQueryDto, // Add this import
  CreateLandingPageDto,
  UpdateLandingPageDto,
  UpdateProfileDto
} from './';
import { ProfileService } from './profile.service';
import { CurrentUser } from 'src/infrastructure/common';
import { IJwtLoginPayload } from 'src/domain';
import { PromptGeneratorService } from 'src/infrastructure/services';
import { EnvironmentConfigService } from 'src/infrastructure/config';
import { LoggerService } from 'src/infrastructure/logger';
import { CacheService } from 'src/infrastructure/drivers';

@Controller('profile')
export class ProfileController {
  constructor(
    private readonly profileService: ProfileService,
    private readonly promptService: PromptGeneratorService,
    private readonly envConfigService: EnvironmentConfigService,
    private readonly logger: LoggerService,
    private readonly cache: CacheService,
  ) { }

  @Post('')
  async createProfile(
    @CurrentUser() user: IJwtLoginPayload,
    @Body() createProfileDto: CreateProfileDto,
  ) {
    const bannerName = `banner-${createProfileDto.channelName}-${new Date().getTime()}.jpg`;
    await this.profileService.downloadAndUploadToGCS(
      createProfileDto.bannerImage,
      bannerName,
    );
    const channelBannerAnalysis = await this.profileService.generateText(
      this.promptService.generateBannerPrompt(),
      `${this.envConfigService.getGCPBucketUrl()}/${bannerName}`,
    );

    const thumbnailName = `thumbnail-${createProfileDto.channelName}-${new Date().getTime()}.jpg`;
    await this.profileService.downloadAndUploadToGCS(
      createProfileDto.thumbnail,
      thumbnailName,
    );
    const channelThumbnailAnalysis = await this.profileService.generateText(
      this.promptService.generateThumbnailPrompt(),
      `${this.envConfigService.getGCPBucketUrl()}/${thumbnailName}`,
    );

    const data: CreateProfile = {
      ...createProfileDto,
      userId: user.id,
      bannerAnalysis: channelBannerAnalysis,
      thumbnailAnalysis: channelThumbnailAnalysis,
    };

    const profile = await this.profileService.saveProfile(data);

    return {
      message: `Profile created`,
      profile,
    };
  }

  @Get()
  async getUserProfile(
    @CurrentUser() user: IJwtLoginPayload
  ) {
    const profile = await this.profileService.getProfile(user.id)

    return {
      message: 'User profile retrieved',
      ...profile
    }
  }

  @Patch()
  async updateUserProfile(
    @CurrentUser() user: IJwtLoginPayload,
    @Body() body: UpdateProfileDto
  ) {
    const profile = await this.profileService.updateProfile(user.id,
      body
    )
    return {
      message: 'User profile updated',
      profile
    }
  }

  @Get('channel/:username')
  async getProfile(@Param('username') username: string) {
    const data = await this.profileService.getChannelProfile(username);
    return { message: 'Profile retrieved', ...data };
  }

  @Get('videos')
  async getChannelVideos(
    @CurrentUser() user: IJwtLoginPayload,
    @Query()
    query: GetChannelVideosQueryDto,
  ) {
    const { max, duration } = query;

    const profile = await this.profileService.getProfile(user.id);

    this.logger.log(`Retrieving videos for channel ${profile.channelId}`)

    const data = await this.profileService.searchChannelVideos({
      channelId: profile.channelId,
      max: isNaN(max) ? 5 : Number(max),
      duration: duration ?? 'any',
      username: profile.username,
    });
    return { messaage: 'Videos retrieved', ...data };
  }

  @Get('style')
  async getStyle(@CurrentUser() user: IJwtLoginPayload) {
    const style = await this.profileService.getStyleGuide(user.id);
    return { message: 'Style retrieved', ...style };
  }

  @Patch('style')
  async updateStyle(@CurrentUser() user: IJwtLoginPayload, @Body() body: UpdateStyleGuideDto) {
    const style = await this.profileService.updateStyleGuide(user.id, body);
    return { message: 'Style updated', ...style };
  }

  @Post('train')
  async createStyle(
    @CurrentUser() user: IJwtLoginPayload,
    @Body() body: TrainDto,
  ) {
    let profile: UserProfileResponse | undefined = undefined;
    const cacheProfile = await this.cache.get(`profile-${user.id}`);

    if (cacheProfile) {
      profile = JSON.parse(cacheProfile);
    } else {
      profile = await this.profileService.getProfile(user.id);
    }

    // const profile = await this.profileService.getProfile(user.id);

    // Video context for LLM
    let videoCounts = 0;
    const videoContexts = [];
    const videos = await this.profileService.getVideos(body.videoIds);

    for (const video of videos.items) {
      const madeForKids = video.status?.madeForKids ?? false;
      const {
        title,
        description,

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
      const mappedComments = comments.items.map((comment) => {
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
        number: videoCounts,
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

      videoCounts++;
    }

    const generatedStyleGuide = await this.profileService.generateText(
      this.promptService.generateStyleGuidePrompt({
        channelName: profile.channelName,
        channelDescription: profile.channelDescription,
        channelBannerAnalysis: profile.bannerAnalysis,
        channelThumbnailAnalysis: profile.thumbnailAnalysis,
        videoContexts: JSON.stringify(videoContexts),
      }),
    );

    const styleGuide = await this.profileService.saveStyleGuide({
      channelName: profile.channelName,
      channelDescription: profile.channelDescription,
      userId: user.id,
      style: generatedStyleGuide,
    });

    await this.cache.set(`style-guide-${user.id}`, styleGuide.style, 60 * 60);

    return { message: 'Style created', ...styleGuide };
  }

  @Get('test')
  async test() {
    return this.profileService.getVideoTranscript('ZpKu2wvquWg');
  }

  @Post('landing-page')
  async createLandingPage(
    @CurrentUser() user: IJwtLoginPayload,
    @Body() createLandingPageDto: CreateLandingPageDto
  ) {
    const landingPage = await this.profileService.createLandingPage(user.id, createLandingPageDto);
    return { message: 'Landing page created', landingPage };
  }

  @Get('landing-page')
  async getLandingPages(@CurrentUser() user: IJwtLoginPayload, @Query() query: { page?: number, threshold?: number }) {
    const landingPages = await this.profileService.getLandingPages(user.id, query);
    return { message: 'Landing pages retrieved', ...landingPages };
  }

  @Get('landing-page/:id')
  async getLandingPage(
    @CurrentUser() user: IJwtLoginPayload,
    @Param('id') id: string
  ) {
    const landingPage = await this.profileService.getLandingPage(user.id, id);
    return { message: 'Landing page retrieved', landingPage };
  }

  @Patch('landing-page/:id')
  async updateLandingPage(
    @CurrentUser() user: IJwtLoginPayload,
    @Param('id') id: string,
    @Body() updateLandingPageDto: UpdateLandingPageDto
  ) {
    const landingPage = await this.profileService.updateLandingPage(user.id, id, updateLandingPageDto);
    return { message: 'Landing page updated', landingPage };
  }

  @Delete('landing-page/:id')
  async deleteLandingPage(
    @CurrentUser() user: IJwtLoginPayload,
    @Param('id') id: string
  ) {
    await this.profileService.deleteLandingPage(user.id, id);
    return { message: 'Landing page deleted' };
  }
}
