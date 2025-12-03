import { Module } from '@nestjs/common';
import { PromptGeneratorService } from './prompt.service';

@Module({
  providers: [PromptGeneratorService],
  exports: [PromptGeneratorService],
})
export class PromptGeneratorModule {}
