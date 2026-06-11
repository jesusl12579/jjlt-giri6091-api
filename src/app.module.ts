import { Module } from '@nestjs/common';
import { TaskModule } from './task/infrastructure/tasks.module';

@Module({
  imports: [
    TaskModule
  ],
})
export class AppModule {}