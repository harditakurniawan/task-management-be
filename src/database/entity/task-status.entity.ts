import { Column, Entity, OneToMany } from "typeorm";
import { Base } from "./base.entity";
import { Task } from "./task.entity";

@Entity()
export class TaskStatus extends Base {
    @Column({ length: 100 })
    name: string;

    @Column({ length: 100 })
    code: string;

    @Column({ type: 'smallint', default: 1 })
    ord: number;

    @OneToMany(() => Task, (task) => task.taskStatus)
    tasks: Task[];
}