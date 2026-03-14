import { User } from "@database/entity/user.entity";
import { BaseTransformer } from "./base.transformer";

export class UserTransformer extends BaseTransformer {

    /**
     * Response users
     * 
     * @param data 
     * @returns 
     */
    static singleTransform (data: User) {
        let response =  { 
            id              : data.id,
            name            : data.name,
            email           : data.email,
            created_at      : data.createdAt
        };

        return response;
    }
}