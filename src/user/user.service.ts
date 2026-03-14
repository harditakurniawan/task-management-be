import { IDataService } from '@core-abstraction/data-service.abstract';
import { BaseFilterDto } from '@core-base-dto/base-filter.dto';
import { UserTransformer } from '@core-transformers/user.transformer';
import { ForbiddenException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { UpdateUserDto } from './dto/update-user.dto';
import { Role } from '@core-enum/role.enum';
import { TaskTransformer } from '@core-transformers/task.transformer';
import { TaskService } from 'src/task/task.service';

@Injectable()
export class UserService {
    constructor(
        protected readonly repositoryService: IDataService,
        protected readonly taskService      : TaskService,
    ) {}

    /**
     * Find all users
     * @param baseFilterDto 
     * @returns 
     */
    public async findAllUsers(baseFilterDto: BaseFilterDto): Promise<UserTransformer> {
        try {
            const { filter, page, perPage } = baseFilterDto;
            const {
                condition,
                pagination: { order, take, skip },
            } = filter;

            const queryCondition = {
                where       : { ...condition },
                relations   : [],
                order,
                take,
                skip,
            };

            const { relations, ... queryConut} = queryCondition;

            const [users, totalRecords] = await Promise.all([
                this.repositoryService.users.getAll(queryCondition),
                this.repositoryService.users.count(queryConut)
            ]);

            return {
                lastPage    : perPage !== 0 ? Math.ceil(totalRecords / perPage) : 0,
                perPage     : perPage,
                page        : page,
                total       : totalRecords,
                data        : UserTransformer.transform(users),
            }
        } catch (error) {
            throw new InternalServerErrorException(error.message);
        }
    }

    /**
     * Find detail user
     * @param userId 
     * @returns 
     */
    public async findDetailUser(userId: string): Promise<UserTransformer> {
        try {
            const user = await this.repositoryService.users.findOneBy({ id: userId });

            if (!user) {
                throw new NotFoundException('User not found');
            }

            return UserTransformer.singleTransform(user);
        } catch (error) {
            throw new InternalServerErrorException(error.message);
        }
    }

    /**
     * Update user
     * @param userId 
     * @param updateUserDto 
     */
    public async updateUser(userId: string, updateUserDto: UpdateUserDto): Promise<void> {
        try {
            const user = await this.repositoryService.users.findOneBy({ id: userId });

            if (!user) {
                throw new NotFoundException('User not found');
            }

            await this.repositoryService.users.update({ id: userId }, updateUserDto);
        } catch (error) {
            throw new InternalServerErrorException(error.message);
        }
    }

    /**
     * Delete user
     * @param userId 
     */
    public async deleteUser(userId: string): Promise<void> {
        try {

            const user = await this.repositoryService.users.findOne({ where: { id: userId }, relations: ['roles'] });

            if (!user) {
                throw new NotFoundException('User not found');
            }

            if (user.roles.some((role) => role.name === Role.ADMIN)) {
                throw new ForbiddenException('You cannot delete admin');
            }

            await this.repositoryService.users.deleteOne({ id: userId });
        } catch (error) {
            if (error instanceof ForbiddenException) {
                throw new ForbiddenException(error.message);
            } else if (error instanceof NotFoundException) {
                throw new NotFoundException(error.message);
            }

            throw new InternalServerErrorException(error.message);
        }
    }

    /**
     * Get task by user
     * @param userId 
     * @returns 
     */
    public async getTaskByUser(userId: string, baseFilterDto: BaseFilterDto): Promise<TaskTransformer> {
        try {
            baseFilterDto.filter.condition = { ...baseFilterDto.filter.condition, user: { id: userId } };

            return this.taskService.getAllTask(baseFilterDto);
        } catch (error) {
            throw new InternalServerErrorException(error.message);
        }
    }
}
