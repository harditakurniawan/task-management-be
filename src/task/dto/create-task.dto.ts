
import { TaskStatus } from '@database/entity/task-status.entity';
import { User } from '@database/entity/user.entity';
import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateTaskDto {
    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    title: string;

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    description: string;

    taskStatus: TaskStatus;
    user: User;
}
