import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../drivers';
import { Prisma } from '@prisma/client';
import { LoggerService } from '../logger';
import { paginate } from '../common';

@Injectable()
export class LandingPageRepository {
    constructor(
        private readonly prismaService: PrismaService,
        private readonly logger: LoggerService
    ) {
        this.logger.setContext('LandingPageRepository');
    }

    async create(data: Prisma.LandingPageUncheckedCreateInput) {
        try {
            const landingPage = await this.prismaService.landingPage.create({ data });
            this.logger.log(`Landing page created: ${landingPage.id}`);
            return landingPage;
        } catch (error) {
            this.logger.error('Error creating landing page', error);
            throw error;
        }
    }

    async getManyByUserId(userId: string, { page, threshold }: { page?: number, threshold?: number }) {
        const { skip, take } = paginate(page, threshold);
        try {
            const [landingPages, total] = await this.prismaService.$transaction([
                this.prismaService.landingPage.findMany({ where: { userId }, skip, take }),
                this.prismaService.landingPage.count({ where: { userId } })
            ]);

            const meta = {
                total,
                page: +page,
                threshold: take,
                totalPages: Math.ceil(total / take)
            }
            this.logger.log(`Retrieved ${landingPages.length} landing pages for userId ${userId}`);
            return { landingPages, meta };
        } catch (error) {
            this.logger.error(`Error retrieving landing pages for userId ${userId}`, error);
            throw error;
        }
    }

    async getById(id: string) {
        try {
            const landingPage = await this.prismaService.landingPage.findUnique({ where: { id } });
            if (!landingPage) {
                throw new NotFoundException(`Landing page with id ${id} not found`);
            }
            return landingPage;
        } catch (error) {
            this.logger.error(`Error retrieving landing page with id ${id}`, error);
            throw error;
        }
    }

    async updateById(id: string, data: Prisma.LandingPageUpdateInput) {
        try {
            const landingPage = await this.prismaService.landingPage.update({ where: { id }, data });
            this.logger.log(`Landing page updated: ${landingPage.id}`);
            return landingPage;
        } catch (error) {
            this.logger.error(`Error updating landing page with id ${id}`, error);
            throw error;
        }
    }

    async deleteById(id: string) {
        try {
            const deletedLandingPage = await this.prismaService.landingPage.delete({ where: { id } });
            this.logger.log(`Landing page deleted: ${deletedLandingPage.id}`);
            return deletedLandingPage;
        } catch (error) {
            this.logger.error(`Error deleting landing page with id ${id}`, error);
            throw error;
        }
    }

    async getAll() {
        try {
            return await this.prismaService.landingPage.findMany();
        } catch (error) {
            this.logger.error('Error retrieving all landing pages', error);
            throw error;
        }
    }
}
