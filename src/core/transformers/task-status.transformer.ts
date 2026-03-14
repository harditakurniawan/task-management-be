import { TaskStatus } from "@database/entity/task-status.entity";
import { BaseTransformer } from "./base.transformer";

export class TaskStatusTransformer extends BaseTransformer {

    /**
     * Response task status
     * 
     * @param data 
     * @returns 
     */
    static singleTransform (data: TaskStatus) {
        let response =  { 
            id              : data.id,
            name            : data.name
        };

        return response;
    }
}