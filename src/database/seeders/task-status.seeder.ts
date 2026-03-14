import { Command } from 'nestjs-command';
import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { IDataService } from '@core-abstraction/data-service.abstract';
import { Role } from '@core-enum/role.enum';
import { TaskStatusEnum } from '@core-enum/task-status.enum';

@Injectable()
export class TaskStatusSeeder {
constructor(
    private readonly repositoryService: IDataService,
) { }

@Command({ command: 'create:task-status', describe: 'create a task status' })
async create() {
    try {
        const isTaskStatusExist = await this.repositoryService.taskStatuses.count({});

        if (isTaskStatusExist > 0) {
            console.log(`${TaskStatusSeeder.name} already exist`);

            return;
        }

        const taskStatuses = [
            {
                name    : 'To Do', 
                code    : TaskStatusEnum.TO_DO, 
                ord    : 1
            },
            {
                name    : 'In Progress', 
                code    : TaskStatusEnum.IN_PROGRESS, 
                ord    : 2
            },
            {
                name    : 'Done', 
                code    : TaskStatusEnum.DONE, 
                ord    : 3
            },
        ];

        await this.repositoryService.taskStatuses.insertMany(taskStatuses);

        console.log(`${TaskStatusSeeder.name} SUCCESS`);
    } catch (error) {
        console.log(`${TaskStatusSeeder.name} ERROR`, error.message);

        throw new InternalServerErrorException(error.message);
    }
}
}