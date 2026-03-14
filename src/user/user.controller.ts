import { Body, Controller, Delete, Get, Param, Put, Query } from '@nestjs/common';
import { UserService } from './user.service';
import { ApiDefaultResponse, ApiOperation, ApiSecurity, ApiTags } from '@nestjs/swagger';
import { ApiResponseExample } from '@core-config/config';
import { Roles } from '@core-decorators/roles.decorator';
import { Role } from '@core-enum/role.enum';
import { BaseFilterDto } from '@core-base-dto/base-filter.dto';
import { UserTransformer } from '@core-transformers/user.transformer';
import { IAuth, IMessage } from '@core-interface/interface';
import { UpdateUserDto } from './dto/update-user.dto';
import { Auth } from '@core-decorators/auth.decorator';
import { PublicRoute } from '@core-decorators/public-route.decorator';
import { TaskTransformer } from '@core-transformers/task.transformer';

@ApiTags('User')
@Controller({ path: 'users', version: '1' })
export class UserController {
  constructor(private readonly userService: UserService) {}

  @ApiOperation({
    description: 'Get all users',
    summary: 'Get All Users (Role Admin)',
  })
  @ApiSecurity('Authentication - Bearer jwt_token')
  @ApiDefaultResponse(ApiResponseExample.DEFAULT)
  @Roles(Role.ADMIN)
  @Get()
  async findAllUsers(@Query() baseFilterDto: BaseFilterDto): Promise<UserTransformer> {
    return await this.userService.findAllUsers(baseFilterDto);
  }

  @ApiOperation({
    description: 'Get detail user',
    summary: 'Get Detail User (Role Admin)',
  })
  @ApiSecurity('Authentication - Bearer jwt_token')
  @ApiDefaultResponse(ApiResponseExample.DEFAULT)
  @Roles(Role.ADMIN)
  @Get(':id')
  async findDetailUser(@Param('id') id: string): Promise<UserTransformer> {
    return await this.userService.findDetailUser(id);
  }

  @ApiOperation({
    description: 'Update user',
    summary: 'Update User (Role Admin)',
  })
  @ApiSecurity('Authentication - Bearer jwt_token')
  @ApiDefaultResponse(ApiResponseExample.DEFAULT)
  @Roles(Role.ADMIN)
  @Put(':id')
  async updateUser(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto): Promise<IMessage> {
    await this.userService.updateUser(id, updateUserDto);

    return {
      message: 'User updated successfully'
    };
  }

  @ApiOperation({
    description: 'Delete user',
    summary: 'Delete User (Role Admin)',
  })
  @ApiSecurity('Authentication - Bearer jwt_token')
  @ApiDefaultResponse(ApiResponseExample.DEFAULT)
  @Roles(Role.ADMIN)
  @Delete(':id')
  async deleteUser(@Param('id') id: string): Promise<IMessage> {
    await this.userService.deleteUser(id);

    return {
      message: 'User deleted successfully'
    };
  }

  @ApiOperation({
    description: 'Get task by user',
    summary: 'Get Task By User',
  })
  @ApiDefaultResponse(ApiResponseExample.DEFAULT)
  @PublicRoute()
  @Get(':user_id/tasks')
  async getTaskByUser(@Param('user_id') user_id: string, @Query() baseFilterDto: BaseFilterDto): Promise<TaskTransformer> {
    return await this.userService.getTaskByUser(user_id, baseFilterDto);
  }
}
