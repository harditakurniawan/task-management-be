import { BaseTransformer } from "./base.transformer";
import { Task } from "@database/entity/task.entity";
import { TaskStatusTransformer } from "./task-status.transformer";
import { UserTransformer } from "./user.transformer";

export class TaskTransformer extends BaseTransformer {

    /**
     * Response task status
     * 
     * @param data 
     * @returns 
     */
    static singleTransform (data: Task) {
        let response =  { 
            id              : data.id,
            title           : data.title,
            description     : data.description,
            status          : TaskStatusTransformer.singleTransform(data.taskStatus),
            created_by      : UserTransformer.singleTransform(data.user)
        };

        return response;
    }
}