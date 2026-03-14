import { PickType } from "@nestjs/swagger";
import { CreateTaskDto } from "./create-task.dto";
import { IsInt, IsNotEmpty } from "class-validator";

export class UpdateTaskDto extends PickType(CreateTaskDto, ['title', 'description', 'taskStatus']) {
    @IsInt()
    @IsNotEmpty()
    status_id: number;
}