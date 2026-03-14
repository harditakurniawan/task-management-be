import { AccessToken } from '@database/entity/access-token.entity';
import { IGenericRepository } from './generic-repository.abstract';
import { User } from '@database/entity/user.entity';
import { Permission } from '@database/entity/permission.entity';
import { Role } from '@database/entity/role.entity';
import { TaskStatus } from '@database/entity/task-status.entity';
import { Task } from '@database/entity/task.entity';

export abstract class IDataService {
  abstract accessTokens   : IGenericRepository<AccessToken>;
  abstract permissions    : IGenericRepository<Permission>;
  abstract roles          : IGenericRepository<Role>;
  abstract taskStatuses   : IGenericRepository<TaskStatus>;
  abstract tasks          : IGenericRepository<Task>;
  abstract users          : IGenericRepository<User>;
}
