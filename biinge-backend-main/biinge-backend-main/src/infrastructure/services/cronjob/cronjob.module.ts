import { forwardRef, Module } from '@nestjs/common';
import { CronjobService } from './cronjob.service';
import { ScheduleModule } from '@nestjs/schedule';
import { YoutubePubsubModule, YoutubePubsubService } from 'src/infrastructure/features';
import { LoggerService } from 'src/infrastructure/logger';
import { ExceptionsService } from 'src/infrastructure/exceptions';

@Module({
    imports: [ScheduleModule.forRoot(), forwardRef(() => YoutubePubsubModule)],
    providers: [CronjobService, LoggerService],
    exports: [CronjobService],
})
export class CronjobModule { }
