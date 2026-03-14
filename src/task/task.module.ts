import { MiddlewareConsumer, Module, NestModule, RequestMethod } from '@nestjs/common';
import { TaskService } from './task.service';
import { TaskController } from './task.controller';
import { DataServicesModule } from '@database/data-service.module';
import { PaginationMiddleware } from '@core-middleware/pagination.middleware';


@Module({
  imports: [
    DataServicesModule,
  ],
  controllers: [TaskController],
  providers: [TaskService],
  exports: [TaskService]
})
export class TaskModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(PaginationMiddleware).forRoutes({
      path: `v1/tasks`,
      method: RequestMethod.GET,
    });

    consumer.apply(PaginationMiddleware).forRoutes({
      path: `v1/tasks/my-tasks`,
      method: RequestMethod.GET,
    });
  }
}
