import { Injectable } from '@nestjs/common';
import { PrismaService } from '../drivers';
import { Prisma } from '@prisma/client';
import { LoggerService } from '../logger';
import { ExceptionsService } from '../exceptions';
import { paginate } from '../common';

@Injectable()
export class NewsletterRepository {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly logger: LoggerService,
    private readonly exceptionService: ExceptionsService
  ) {
    this.logger.setContext('NewsletterRepository');
  }

  async createNewsletter(data: Prisma.NewsletterUncheckedCreateInput) {
    try {
      const newsletter = await this.prismaService.newsletter.create({ data });
      this.logger.log(`Newsletter created: ${newsletter.id}`);
      return newsletter;
    } catch (error) {
      this.logger.error('Error creating newsletter', error);
      throw error;
    }
  }

  async getNewsletterById(id: string) {
    try {
      const newsletter = await this.prismaService.newsletter.findUnique({ where: { id } });
      if (!newsletter) {
        throw this.exceptionService.notFoundException({
          message: `Newsletter with id ${id} not found`,
        });
      }
      return newsletter;
    } catch (error) {
      this.logger.error(`Error retrieving newsletter with id ${id}`, error);
      throw error;
    }
  }

  async getNewslettersByVideoId(videoId: string) {
    try {
      const newsletters = await this.prismaService.newsletter.findMany({ where: { videoId } });
      this.logger.log(`Retrieved ${newsletters.length} newsletters for videoId ${videoId}`);
      return newsletters;
    } catch (error) {
      this.logger.error(`Error retrieving newsletters for videoId ${videoId}`, error);
      throw error;
    }
  }

  async updateNewsletter(id: string, data: Prisma.NewsletterUpdateInput) {
    try {

      const newsletter = await this.prismaService.newsletter.update({ where: { id }, data });
      this.logger.log(`Newsletter updated: ${newsletter.id}`);
      return newsletter;
    } catch (error) {
      this.logger.error(`Error updating newsletter with id ${id}`, error);
      throw error;
    }
  }

  async deleteNewsletter(id: string) {
    try {
      const deletedNewsletter = await this.prismaService.newsletter.delete({ where: { id } });
      this.logger.log(`Newsletter deleted: ${deletedNewsletter.id}`);
      return deletedNewsletter;
    } catch (error) {
      this.logger.error(`Error deleting newsletter with id ${id}`, error);
      throw error;
    }
  }

  async getAllNewsletters(userId: string, { page, threshold }: { page?: number, threshold?: number }) {
    try {
      const { skip, take } = paginate(page, threshold);

      const newsletters = await this.prismaService.newsletter.findMany({ take, skip });
      const total = await this.prismaService.newsletter.count();
      const meta = {
        page,
        threshold: take,
        total,
        totalPages: Math.ceil(total / take)
      }
      this.logger.log(`Retrieved ${newsletters.length} newsletters`);
      return { meta, newsletters };
    } catch (error) {
      this.logger.error('Error retrieving all newsletters', error);
      throw error;
    }
  }
}
