import { Injectable, OnApplicationBootstrap } from '@nestjs/common';
import { MySQLGenericRepository } from './mysql-generic.repository';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AccessToken } from './entity/access-token.entity';
import { User } from './entity/user.entity';
import { IDataService } from '@core-abstraction/data-service.abstract';
import { Permission } from './entity/permission.entity';
import { Role } from './entity/role.entity';
import { TaskStatus } from './entity/task-status.entity';
import { Task } from './entity/task.entity';

@Injectable()
export class MySQLDataService implements IDataService, OnApplicationBootstrap
{
  accessTokens  : MySQLGenericRepository<AccessToken>;
  permissions   : MySQLGenericRepository<Permission>;
  roles         : MySQLGenericRepository<Role>;
  taskStatuses  : MySQLGenericRepository<TaskStatus>;
  tasks         : MySQLGenericRepository<Task>;
  users         : MySQLGenericRepository<User>;

  constructor(
    @InjectRepository(AccessToken) private accessTokenRepository  : Repository<AccessToken>,
    @InjectRepository(Permission) private permissionRepository    : Repository<Permission>,
    @InjectRepository(Role) private roleRepository                : Repository<Role>,
    @InjectRepository(TaskStatus) private taskStatusRepository    : Repository<TaskStatus>,
    @InjectRepository(Task) private taskRepository                : Repository<Task>,
    @InjectRepository(User) private userRepository                : Repository<User>,
  ) {}

  onApplicationBootstrap() {
    this.accessTokens   = new MySQLGenericRepository<AccessToken>(this.accessTokenRepository);
    this.permissions    = new MySQLGenericRepository<Permission>(this.permissionRepository);
    this.roles          = new MySQLGenericRepository<Role>(this.roleRepository);
    this.taskStatuses   = new MySQLGenericRepository<TaskStatus>(this.taskStatusRepository);
    this.tasks          = new MySQLGenericRepository<Task>(this.taskRepository);
    this.users          = new MySQLGenericRepository<User>(this.userRepository);
  }
}
