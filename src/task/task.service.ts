import { ForbiddenException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { IDataService } from '@core-abstraction/data-service.abstract';
import { TaskStatusEnum } from '@core-enum/task-status.enum';
import { IAuth } from '@core-interface/interface';
import { User } from '@database/entity/user.entity';
import { TaskStatusTransformer } from '@core-transformers/task-status.transformer';
import { BaseFilterDto } from '@core-base-dto/base-filter.dto';
import { TaskTransformer } from '@core-transformers/task.transformer';
import { UpdateTaskDto } from './dto/update-task.dto';
import { TaskStatus } from '@database/entity/task-status.entity';

@Injectable()
export class TaskService {
    constructor(
        protected readonly repositoryService: IDataService
    ) {}

    /**
     * Get all task status
     * @returns 
     */
    public async getAllTaskStatus(): Promise<TaskStatusTransformer> {
        try {
            const taskStatuses =  await this.repositoryService.taskStatuses.getAll({ order: { ord: 'ASC' } });
            console.log('taskStatuses', taskStatuses);

            return {
                data: TaskStatusTransformer.transform(taskStatuses)
            }
        } catch (error) {
            throw new InternalServerErrorException(error);
        }
    }

    /**
     * Create new task
     * @param createTaskDto 
     * @param auth 
     */
    public async createNewTask(createTaskDto: CreateTaskDto, auth: IAuth): Promise<void> {
        try {
            const defaultTaskStatus = await this.repositoryService.taskStatuses.findOne({ where: { code: TaskStatusEnum.TO_DO } });

            createTaskDto.taskStatus = defaultTaskStatus;
            createTaskDto.user = { id: auth.id } as User;

            await this.repositoryService.tasks.save(createTaskDto);
        } catch (error) {
            throw new InternalServerErrorException(error);
        }
    }

    /**
     * Get all task
     * @param baseFilterDto 
     * @returns 
     */
    public async getAllTask(baseFilterDto: BaseFilterDto): Promise<TaskTransformer> {
        try {
            const { filter, page, perPage } = baseFilterDto;
            const {
                condition,
                pagination: { order, take, skip },
            } = filter;

            console.log('condition', condition);

            const queryCondition = {
                where       : { ...condition },
                relations   : ['user', 'taskStatus'],
                order,
                take,
                skip,
            };

            const { relations, ... queryConut} = queryCondition;

            const [task, totalRecords] = await Promise.all([
                this.repositoryService.tasks.getAll(queryCondition),
                this.repositoryService.tasks.count(queryConut)
            ]);

            return {
                lastPage    : perPage !== 0 ? Math.ceil(totalRecords / perPage) : 0,
                perPage     : perPage,
                page        : page,
                total       : totalRecords,
                data        : TaskTransformer.transform(task),
            }
        } catch (error) {
            throw new InternalServerErrorException(error);
        }
    }

    /**
     * Get detail task
     * @param taskId
     * @returns 
     */
    public async getDetailTask(taskId: string): Promise<{ data: TaskTransformer }> {
        try {
            const task = await this.repositoryService.tasks.findOne({ where: { id: taskId }, relations: ['user', 'taskStatus'] });

            return {
                data: TaskTransformer.singleTransform(task)
            }
        } catch (error) {
            throw new InternalServerErrorException(error);
        }
    }

    /**
     * Update task
     * @param taskId 
     * @param updateTaskDto 
     * @param auth 
     */
    public async updateTask(taskId: string, updateTaskDto: UpdateTaskDto, auth: IAuth): Promise<void> {
        try {
            const detailTask = await this.getDetailTask(taskId);

            if (detailTask.data['created_by'].id !== auth.id) {
                throw new ForbiddenException('You are not authorized to update this task');
            }

            updateTaskDto.taskStatus = { id: updateTaskDto.status_id } as TaskStatus;
            delete updateTaskDto.status_id;

            await this.repositoryService.tasks.update({ id: taskId }, updateTaskDto);
        } catch (error) {
            if (error instanceof ForbiddenException) {
                throw new ForbiddenException(error.message);
            }

            throw new InternalServerErrorException(error);
        }
    }

    /**
     * Delete task
     * @param taskId
     * @param auth 
     */
    public async deleteTask(taskId: string, auth: IAuth): Promise<void> {
        try {
            const detailTask = await this.getDetailTask(taskId);

            if (detailTask.data['created_by'].id !== auth.id) {
                throw new ForbiddenException('You are not authorized to delete this task');
            }

            await this.repositoryService.tasks.deleteOne({ id: taskId });
        } catch (error) {
            if (error instanceof ForbiddenException) {
                throw new ForbiddenException(error.message);
            }

            throw new InternalServerErrorException(error)
        }
    }
}
