import { RegistrationDto } from '@authentication/dto/registration.dto';
import { PickType } from '@nestjs/mapped-types';

export class UpdateUserDto extends PickType(RegistrationDto, ['email', 'name']) {}
