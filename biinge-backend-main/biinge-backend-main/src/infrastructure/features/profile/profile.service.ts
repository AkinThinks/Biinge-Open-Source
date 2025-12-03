import { Inject, Injectable } from '@nestjs/common';
import axios from 'axios';
import { EnvironmentConfigService } from 'src/infrastructure/config';
import { ExceptionsService } from 'src/infrastructure/exceptions';
import { LoggerService } from 'src/infrastructure/logger';
import {
  CreateProfileDto,
  CreateProfile,
  ChannelProfileResponse,
  YoutubeSearchResult,
  YouTubeCommentThreadResponse,
  YouTubeVideoResponse,
  CreateStyleGuide,
  StyleGuide,
  UpdateStyleGuideDto,
  LandingPage,
  UpdateLandingPageDto,
  CreateLandingPageDto,
  UpdateProfile,
} from './dto';
import { ProfileRepository } from 'src/infrastructure/repository/profile.repository';
import {
  HttpService,
  GCSUploadService,
  PromptGeneratorService,
} from 'src/infrastructure/services';
import { GeminiService } from 'src/infrastructure/services/gemini';
import { CacheService } from 'src/infrastructure/drivers';
import { youtube_v3 } from '@googleapis/youtube';
import { isYouTubeShort, isYouTubeShortV2 } from 'src/infrastructure/common';
import { LandingPageRepository } from 'src/infrastructure/repository';
import { isBoolean } from 'class-validator';

@Injectable()
export class ProfileService {
  constructor(
    private readonly envConfigService: EnvironmentConfigService,
    private readonly exceptionService: ExceptionsService,
    private readonly loggerService: LoggerService,
    private readonly profileRepository: ProfileRepository,
    @Inject('CustomHttpService')
    private readonly httpService: HttpService,
    private readonly gcsUploadService: GCSUploadService,
    private readonly gemini: GeminiService,
    private readonly cache: CacheService,
    private readonly landingPageRepository: LandingPageRepository,
    private readonly promptService: PromptGeneratorService,
  ) {
    this.loggerService.setContext('ProfileService');
  }

  private youtube = new youtube_v3.Youtube({
    apiVersion: 'v3',
  });

  async saveProfile(data: CreateProfile) {
    try {
      // Convert the object to a JSON string before saving it in Redis
      const profile = await this.profileRepository.saveProfile(data);
      this.cache.set(
        `profile-${profile.userId}`,
        JSON.stringify(profile),
        60 * 60,
      );
      return profile;
    } catch (error) {
      this.loggerService.error(`Failed to save profile, error: ${error}`);
      throw this.exceptionService.badRequestException({
        message: 'Failed to save profile',
        code_error: 400,
      });
    }
  }

  async getProfile(userId: string) {
    try {

      const profile = await this.profileRepository.getProfileByUserId(userId);

      if (!profile) {
        this.loggerService.log(`Profile not found for ${userId}`)
        throw this.exceptionService.notFoundException({
          message: 'Profile not found',
          code_error: 404,
        });
      }

      return profile;
    } catch (error) {
      this.loggerService.log(`Failed to retrieve profile for ${userId}`)
      throw this.exceptionService.internalServerErrorException({
        message: 'Failed to retrieve profile',
      });
    }

  }

  async updateProfile(userId: string, data: UpdateProfile) {
    try {
      const profile = await this.profileRepository.updateProfile(userId, data);
      this.cache.set(`profile-${userId}`, JSON.stringify(profile), 60 * 60);
      return profile;
    } catch (error) {
      this.loggerService.error(`Failed to update profile for ${userId}`)
      throw this.exceptionService.internalServerErrorException({
        message: 'Failed to update profile',
      });
    }
  }

  async saveStyleGuide(data: CreateStyleGuide) {
    try {
      return await this.profileRepository.createStyleGuide(data);
    } catch (error) {
      this.loggerService.error(`Failed to create style guide${error}`);
      throw this.exceptionService.badRequestException({
        message: 'Failed to save style guide',
        code_error: 400,
      });
    }
  }

  async getStyleGuide(userId: string): Promise<StyleGuide> {
    const styleGuide =
      await this.profileRepository.getStyleGuideByUserId(userId);
    if (!styleGuide) {
      throw this.exceptionService.notFoundException({
        message: 'Style guide not found',
        code_error: 404,
      });
    }
    return styleGuide;
  }

  async updateStyleGuide(userId: string, updateData: UpdateStyleGuideDto) {
    try {
      const updatedData = {
        ...updateData,
        userId, // Ensure userId is not overwritten
      };

      const updatedStyleGuide = await this.profileRepository.updateStyleGuide(
        userId,
        updatedData,
      );

      this.loggerService.log(`Style guide updated for user ${userId}`);
      return updatedStyleGuide;
    } catch (error) {
      this.loggerService.error(`Failed to update style guide: ${error}`);
      throw this.exceptionService.internalServerErrorException({
        message: 'Failed to update style guide',
        code_error: 500,
      });
    }
  }

  async getChannelProfile(username: string): Promise<ChannelProfileResponse> {
    try {
      const { data: channel } = await this.youtube.channels.list({
        part: ['snippet', 'brandingSettings'],
        forHandle: username,
        key: this.envConfigService.getGCPApiKey(),
      });

      if (!channel) {
        this.loggerService.log(
          `Unable to retrieve channel details for ${username}`,
        );
        throw this.exceptionService.notFoundException({
          message: `Unable to retrieve channel @${username}`,
        });
      }

      const callToAction = await this.gemini.generateText(
        this.promptService.generateCallToActionPrompt({
          channelName: channel.items[0].snippet.title,
          channelDescription: channel.items[0].snippet.description,
          keywords: channel.items[0].brandingSettings.channel.keywords,
        }),
      );

      return {
        channelName: channel.items[0].snippet.title,
        channelDescription: channel.items[0].snippet.description,
        channelId: channel.items[0].id,
        profileImage: channel.items[0].snippet.thumbnails.default.url,
        bannerImage: channel.items[0].brandingSettings.image.bannerExternalUrl,
        country: channel.items[0].snippet.country,
        callToAction,
      };
    } catch (err) {
      this.loggerService.error(`Could not get channel profile, error: ${err}`);
      throw this.exceptionService.notFoundException({
        message: 'Something went wrong',
        code_error: 404,
      });
    }
  }

  /**
   * Searches for videos in a YouTube channel based on the provided parameters.
   *
   * @param {Object} options - The search options.
   * @param {string} options.channelId - The ID of the YouTube channel to search in.
   * @param {number} [options.max=5] - The maximum number of videos to retrieve.
   * @param {string} [options.duration='any'] - The duration of the videos to retrieve.
   * @returns {Promise<YoutubeSearchResult>} - A promise that resolves to the search result.
   * @throws {BadRequestException} - If an error occurs during the search.
   */
  async searchChannelVideos({
    channelId,
    max = 5,
    duration = 'any',
    username,
  }: {
    channelId: string;
    max?: number;
    duration?: string;
    username: string;
  }): Promise<any> {
    const link = `${this.envConfigService.getYoutubeBaseUrl()}/search`;
    console.log({ channelId, max, duration });

    // const youtube = new youtube_v3.Youtube({
    //   apiVersion: 'v3',
    // })

    try {
      // Get uploadId that represents a channel uploads
      const { data: channel } = await this.youtube.channels.list({
        part: ['contentDetails'],
        forHandle: username,
        key: this.envConfigService.getGCPApiKey(),
      });

      if (!channel) {
        this.loggerService.log(
          `Unable to retrieve channel details for ${username}`,
        );
        throw this.exceptionService.notFoundException({
          message: `Unable to retrieve channel @${username}`,
        });
      }

      const uploadId =
        channel?.items?.[0]?.contentDetails?.relatedPlaylists?.uploads;

      if (!uploadId) {
        this.loggerService.log(`Unable to retrieve uploads id for ${username}`);
        throw this.exceptionService.notFoundException({
          message: `Unable to retrieve uploads id for @${username}`,
        });
      }

      // Get all videos from the channel
      const { data: playlistItems } = await this.youtube.playlistItems.list({
        part: ['contentDetails'],
        playlistId: uploadId,
        maxResults: 50,
        key: this.envConfigService.getGCPApiKey(),
      });

      const videoIds = playlistItems?.items?.map(
        (video) => video?.contentDetails?.videoId,
      );

      const { data: videos } = await this.youtube.videos.list({
        id: videoIds,
        part: [
          'contentDetails, id, liveStreamingDetails, localizations, recordingDetails, snippet, statistics, status, topicDetails',
        ],
        key: this.envConfigService.getGCPApiKey(),
      });

      if (duration === 'short') {
        const shorts = videos?.items?.filter((video) =>
          isYouTubeShortV2(video?.contentDetails?.duration),
        );
        return { items: shorts.slice(0, max) };
      }

      const videosWithoutShorts = videos?.items?.filter(
        (video) => !isYouTubeShortV2(video?.contentDetails?.duration),
      );

      this.loggerService.log(`Videos retrieved for ${username}`);
      return { items: videosWithoutShorts.slice(0, max) };
    } catch (err) {
      this.loggerService.error(`Could search video, error: ${err}`);
      throw this.exceptionService.badRequestException({
        message: 'Something went wrong',
        code_error: 400,
      });
    }
  }

  async getVideos(videoIds: string): Promise<YouTubeVideoResponse> {
    const link = `${this.envConfigService.getYoutubeBaseUrl()}/videos?id=${videoIds.replace(/ /g, '').replace(/,/g, '&id=')}`;

    const params = {
      part: 'contentDetails, id, liveStreamingDetails, localizations, recordingDetails, snippet, statistics, status, topicDetails',
      id: videoIds,
      key: this.envConfigService.getGCPApiKey(),
    };

    try {
      const res = await this.httpService.get(`${link}`, {
        params,
      });
      this.loggerService.log(`Videos for """${videoIds}""" retrieved`);
      return res.data;
    } catch (err) {
      this.loggerService.error(`Could not get videos: ${err}`);
      throw this.exceptionService.badRequestException({
        message: 'Could not get videos, something went wrong',
        code_error: 500,
      });
    }
  }

  async getVideoComments(
    videoId: string,
  ): Promise<YouTubeCommentThreadResponse> {
    const link = `${this.envConfigService.getYoutubeBaseUrl()}/commentThreads`;

    const params = {
      part: 'snippet',
      videoId,
      key: this.envConfigService.getGCPApiKey(),
    };

    try {
      const res = await this.httpService.get(`${link}`, {
        params,
      });
      this.loggerService.log(`Comments retrieved for ${videoId}`);
      return res.data;
    } catch (err) {
      this.loggerService.warn(`Could not get video comments, error: ${err}`);
      return null;
    }
  }

  async getVideoTranscript(videoId: string) {
    try {
      const res = await this.httpService.post(
        `${this.envConfigService.getTranscriptUrl()}/transcript`,
        { videoId },
        {
          headers: {
            'x-api-key': this.envConfigService.getApiKey(),
          },
        },
      );
      this.loggerService.log(`Transcript retrieved for ${videoId}`);
      return res.data;
    } catch (e) {
      this.loggerService.error('Could not get transcript');
      return "Video transcript not available, use the video's description and other data instead";
    }
  }

  async downloadAndUploadToGCS(
    resourceUrl: string,
    destinationFileName: string,
  ): Promise<any> {
    try {
      return await this.gcsUploadService.downloadAndPipeToGCS(
        resourceUrl,
        destinationFileName,
      );
    } catch (err) {
      this.loggerService.error(`Error uploading, error: ${err}`);
      throw this.exceptionService.badRequestException({
        message: 'Something went wrong',
        code_error: 400,
      });
    }
  }

  async generateText(prompt: string, fileUrl?: string) {
    try {
      const result = await this.gemini.generateText(prompt, fileUrl);
      return result;
    } catch (err) {
      this.loggerService.error(`Unable to generate text, error: ${err}`);
      throw this.exceptionService.badRequestException({
        message: 'Something went wrong',
        code_error: 400,
      });
    }
  }

  async createLandingPage(
    userId: string,
    createLandingPageDto: CreateLandingPageDto,
  ): Promise<LandingPage> {
    try {
      const profile = await this.profileRepository.getProfileByUserId(userId);
      const landingPage = await this.landingPageRepository.create({
        userId,
        ...createLandingPageDto,
        pageHeader: createLandingPageDto.pageHeader ?? profile?.channelName,
        pageDescription:
          createLandingPageDto.pageDescription ?? profile?.channelDescription,
        bannerImage: createLandingPageDto.bannerImage ?? profile?.bannerImage,
        profileImage: createLandingPageDto.profileImage ?? profile.thumbnail,
        useBranding: isBoolean(createLandingPageDto.useBranding)
          ? Boolean(createLandingPageDto.useBranding)
          : true,
      });
      return landingPage;
    } catch (error) {
      this.loggerService.error(`Failed to create landing page: ${error}`);
      throw this.exceptionService.internalServerErrorException({
        message: 'Failed to create landing page',
        code_error: 500,
      });
    }
  }

  async getLandingPages(
    userId: string,
    { page, threshold }: { page?: number; threshold?: number },
  ) {
    try {
      return await this.landingPageRepository.getManyByUserId(userId, {
        page: +page,
        threshold: +threshold,
      });
    } catch (error) {
      this.loggerService.error(`Failed to retrieve landing pages: ${error}`);
      throw this.exceptionService.internalServerErrorException({
        message: 'Failed to retrieve landing pages',
        code_error: 500,
      });
    }
  }

  async getLandingPage(userId: string, id: string): Promise<LandingPage> {
    try {
      const landingPage = await this.landingPageRepository.getById(id);
      if (landingPage.userId !== userId) {
        throw this.exceptionService.forbiddenException({
          message: 'You do not have permission to access this landing page',
          code_error: 403,
        });
      }
      return landingPage;
    } catch (error) {
      if (error.status === 403) throw error;
      this.loggerService.error(`Failed to retrieve landing page: ${error}`);
      throw this.exceptionService.internalServerErrorException({
        message: 'Failed to retrieve landing page',
        code_error: 500,
      });
    }
  }

  async updateLandingPage(
    userId: string,
    id: string,
    updateLandingPageDto: UpdateLandingPageDto,
  ): Promise<LandingPage> {
    try {
      const existingLandingPage = await this.landingPageRepository.getById(id);
      if (existingLandingPage.userId !== userId) {
        throw this.exceptionService.forbiddenException({
          message: 'You do not have permission to update this landing page',
          code_error: 403,
        });
      }
      return await this.landingPageRepository.updateById(
        id,
        updateLandingPageDto,
      );
    } catch (error) {
      if (error.status === 403) throw error;
      this.loggerService.error(`Failed to update landing page: ${error}`);
      throw this.exceptionService.internalServerErrorException({
        message: 'Failed to update landing page',
        code_error: 500,
      });
    }
  }

  async deleteLandingPage(userId: string, id: string): Promise<void> {
    try {
      const existingLandingPage = await this.landingPageRepository.getById(id);
      if (existingLandingPage.userId !== userId) {
        throw this.exceptionService.forbiddenException({
          message: 'You do not have permission to delete this landing page',
          code_error: 403,
        });
      }
      await this.landingPageRepository.deleteById(id);
    } catch (error) {
      if (error.status === 403) throw error;
      this.loggerService.error(`Failed to delete landing page: ${error}`);
      throw this.exceptionService.internalServerErrorException({
        message: 'Failed to delete landing page',
        code_error: 500,
      });
    }
  }
}
