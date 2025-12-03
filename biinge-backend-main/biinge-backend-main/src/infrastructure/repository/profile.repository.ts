import { Injectable } from '@nestjs/common';
import { PrismaService } from '../drivers';
import { Prisma } from '@prisma/client';
import { LoggerService } from '../logger';

@Injectable()
export class ProfileRepository {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly logger: LoggerService,
  ) {
    this.logger.setContext('ProfileRepository');
  }

  async saveProfile(data: Prisma.ProfileUncheckedCreateInput) {
    try {
      const exists = await this.getProfileByUserId(data.userId);
      if (exists) {
        const { userId, ...rest } = data;
        return await this.updateProfile(userId, rest);
      }
      const profile = await this.prismaService.profile.create({ data });
      this.logger.log(`Profile created: ${profile.id}`);
      return profile;
    } catch (error) {
      this.logger.error('Error saving profile', error);
      throw error;
    }
  }

  async updateProfile(userId: string, data: Prisma.ProfileUpdateInput) {
    try {
      const profile = await this.prismaService.profile.update({
        where: { userId },
        data,
      });
      this.logger.log(`Profile updated: ${profile.id}`);
      return profile;
    } catch (error) {
      this.logger.error(`Error updating profile for userId ${userId}`, error);
      throw error;
    }
  }

  async getProfileByUserId(userId: string) {
    try {
      const profile = await this.prismaService.profile.findUnique({
        where: { userId },
      });
      if (!profile) {
        this.logger.warn(`Profile not found for userId ${userId}`);
      }
      return profile;
    } catch (error) {
      this.logger.error(`Error retrieving profile for userId ${userId}`, error);
      throw error;
    }
  }

  async createStyleGuide(data: Prisma.StyleGuideUncheckedCreateInput) {
    try {
      const style = await this.getStyleGuideByUserId(data.userId);
      if (style) {
        const { userId, ...rest } = data;
        return await this.updateStyleGuide(userId, rest);
      }
      const newStyle = await this.prismaService.styleGuide.create({ data });
      this.logger.log(`StyleGuide created: ${newStyle.id}`);
      return newStyle;
    } catch (error) {
      this.logger.error('Error creating style guide', error);
      throw error;
    }
  }

  async updateStyleGuide(userId: string, data: Prisma.StyleGuideUpdateInput) {
    try {
      const styleGuide = await this.prismaService.styleGuide.update({
        where: { userId },
        data,
      });
      this.logger.log(`StyleGuide updated: ${styleGuide.id}`);
      return styleGuide;
    } catch (error) {
      this.logger.error(`Error updating style guide for userId ${userId}`, error);
      throw error;
    }
  }

  async getStyleGuideByUserId(userId: string) {
    try {
      const styleGuide = await this.prismaService.styleGuide.findUnique({
        where: { userId },
      });
      if (!styleGuide) {
        this.logger.warn(`StyleGuide not found for userId ${userId}`);
      }
      return styleGuide;
    } catch (error) {
      this.logger.error(`Error retrieving style guide for userId ${userId}`, error);
      throw error;
    }
  }
}
