import { MiddlewareConsumer, Module, NestModule, RequestMethod } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { DataServicesModule } from '@database/data-service.module';
import { PaginationMiddleware } from '@core-middleware/pagination.middleware';
import { TaskService } from 'src/task/task.service';

@Module({
  imports: [
    DataServicesModule,
  ],
  controllers: [UserController],
  providers: [
    UserService,
    TaskService
  ]
})
export class UserModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(PaginationMiddleware).forRoutes({
      path: `v1/users`,
      method: RequestMethod.GET,
    });

    consumer.apply(PaginationMiddleware).forRoutes({
      path: `v1/users/:user_id/tasks`,
      method: RequestMethod.GET,
    });
  }
}