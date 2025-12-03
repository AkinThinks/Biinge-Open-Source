import { Controller, Post, Body, Param, Put, Delete, Get, Query, Patch } from '@nestjs/common';
import { NewsletterService } from './newsletter.service';
import { CreateNewsletterDto, Newsletter } from './dto/newsletter.dto';
import { CurrentUser } from 'src/infrastructure/common';
import { IJwtLoginPayload } from 'src/domain';
import { LoggerService } from 'src/infrastructure/logger';
import { CreateNewsletter } from './dto';

@Controller('newsletter')
export class NewsletterController {
  constructor(
    private readonly newsletterService: NewsletterService,
    private readonly logger: LoggerService,
  ) {
    this.logger.setContext('NewsletterController');
  }

  @Post()
  async createNewsletter(
    @CurrentUser() user: IJwtLoginPayload,
    @Body() createNewsletterDto: CreateNewsletterDto,
  ) {

    const createdNewsletter = await this.newsletterService.generateNewsletter({ videoId: createNewsletterDto.videoId, userId: user.id })

    return { message: 'Newsletter created successfully', ...createdNewsletter };
  }

  @Get()
  async getAllNewsletters(
    @CurrentUser() user: IJwtLoginPayload,
    @Query() query: { page?: number, threshold?: number },
  ) {
    const newsletters = await this.newsletterService.getAllNewsletters(user.id, +query.page, +query.threshold);
    return { message: 'Newsletters fetched successfully', ...newsletters };
  }

  @Get(':newsletterId')
  async getOneNewsletter(@Param('newsletterId') newsletterId: string) {
    const newsletter = await this.newsletterService.getOneNewsletter(newsletterId);
    return { message: 'Newsletter fetched successfully', ...newsletter };
  }

  @Post(':newsletterId/send')
  async sendNewsletter(
    @Param('newsletterId') newsletterId: string,
  ): Promise<void> {
    return this.newsletterService.sendNewsletter(newsletterId);
  }

  @Patch(':newsletterId')
  async updateNewsletter(
    @Param('newsletterId') newsletterId: string,
    @Body() updateNewsletterDto: Partial<CreateNewsletterDto>,
  ) {
    return this.newsletterService.updateNewsletter(
      newsletterId,
      updateNewsletterDto,
    );
  }

  @Delete(':newsletterId')
  async deleteNewsletter(
    @Param('newsletterId') newsletterId: string,
  ): Promise<void> {
    return this.newsletterService.deleteNewsletter(newsletterId);
  }
}
