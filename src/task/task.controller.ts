import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { TaskService } from './task.service';
import { ApiDefaultResponse, ApiOperation, ApiSecurity, ApiTags } from '@nestjs/swagger';
import { Roles } from '@core-decorators/roles.decorator';
import { Role } from '@core-enum/role.enum';
import { ApiResponseExample } from '@core-config/config';
import { CreateTaskDto } from './dto/create-task.dto';
import { IAuth, IMessage } from '@core-interface/interface';
import { Auth } from '@core-decorators/auth.decorator';
import { PublicRoute } from '@core-decorators/public-route.decorator';
import { TaskStatusTransformer } from '@core-transformers/task-status.transformer';
import { TaskTransformer } from '@core-transformers/task.transformer';
import { BaseFilterDto } from '@core-base-dto/base-filter.dto';
import { User } from '@database/entity/user.entity';
import { UpdateTaskDto } from './dto/update-task.dto';

@ApiTags('Task')
@Controller({ path: 'tasks', version: '1' })
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  @ApiOperation({
    description: 'Get all task status',
    summary: 'Get All Task Status',
  })
  @ApiSecurity('Authentication - Bearer jwt_token')
  @ApiDefaultResponse(ApiResponseExample.DEFAULT)
  @Roles(Role.USER)
  @Get('status')
  async getAllTaskStatus(): Promise<TaskStatusTransformer> {
    return await this.taskService.getAllTaskStatus();
  }

  @ApiOperation({
    description: 'Create task',
    summary: 'Create Task',
  })
  @ApiSecurity('Authentication - Bearer jwt_token')
  @ApiDefaultResponse(ApiResponseExample.DEFAULT)
  @Roles(Role.USER)
  @Post()
  async createNewTask(@Body() createTaskDto: CreateTaskDto, @Auth() auth: IAuth): Promise<IMessage> {
    await this.taskService.createNewTask(createTaskDto, auth);

    return {
      message: 'Task created successfully',
    };
  }

  @ApiOperation({
    description: 'Get all task',
    summary: 'Get All Task',
  })
  @ApiDefaultResponse(ApiResponseExample.DEFAULT)
  @PublicRoute()
  @Get()
  async getAllTask(@Query() baseFilterDto: BaseFilterDto): Promise<TaskTransformer> {
    return await this.taskService.getAllTask(baseFilterDto);
  }

  @ApiOperation({
    description: 'Get my task',
    summary: 'Get My Task',
  })
  @ApiDefaultResponse(ApiResponseExample.DEFAULT)
  @Get('my-tasks')
  async getMyTask(@Query() baseFilterDto: BaseFilterDto, @Auth() auth: IAuth): Promise<TaskTransformer> {
    baseFilterDto.filter.condition = { ...baseFilterDto.filter.condition, user: { id: auth.id } };

    return await this.taskService.getAllTask(baseFilterDto);
  }

  @ApiOperation({
    description: 'Get detail task',
    summary: 'Get Detail Task',
  })
  @ApiDefaultResponse(ApiResponseExample.DEFAULT)
  @PublicRoute()
  @Get(':id')
  async getDetailTask(@Param('id') id: string): Promise<TaskTransformer> {
    return await this.taskService.getDetailTask(id);
  }

  @ApiOperation({
    description: 'Update task',
    summary: 'Update Task',
  })
  @ApiDefaultResponse(ApiResponseExample.DEFAULT)
  @Put(':id')
  async updateTask(@Param('id') id: string, @Body() updateTaskDto: UpdateTaskDto, @Auth() auth: IAuth): Promise<IMessage> {
    await this.taskService.updateTask(id, updateTaskDto, auth);

    return {
      message: 'Task updated successfully',
    };
  }

  @ApiOperation({
    description: 'Delete task',
    summary: 'Delete Task',
  })
  @ApiDefaultResponse(ApiResponseExample.DEFAULT)
  @Delete(':id')
  async deleteTask(@Param('id') id: string, @Auth() auth: IAuth): Promise<IMessage> {
    await this.taskService.deleteTask(id, auth);

    return {
      message: 'Task deleted successfully',
    };
  }
}
