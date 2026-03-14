import { Column, Entity, ManyToOne } from "typeorm";
import { Base } from "./base.entity";
import { User } from "./user.entity";
import { TaskStatus } from "./task-status.entity";

@Entity()
export class Task extends Base {
    @Column({ length: 100 })
    title: string;

    @Column({ type: 'text' })
    description: string;

    @ManyToOne(() => User, (user) => user.tasks)
    user: User;

    @ManyToOne(() => TaskStatus, (taskStatus) => taskStatus.tasks)
    taskStatus: TaskStatus;
}