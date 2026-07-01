import { PartialType } from '@nestjs/swagger';
import { CreateUserDto } from './create-user.dto';

/**
 * All `CreateUserDto` fields, made optional, with Swagger metadata preserved.
 */
export class UpdateUserDto extends PartialType(CreateUserDto) {}
