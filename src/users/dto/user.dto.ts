import { Type } from 'class-transformer';
import { IsEnum, IsInt, IsString, Length, Matches, Max, Min } from 'class-validator';
import { MAX_ID, Trim, WhenProvided } from '../../common/validation/validation.helpers';
import { Role } from '../../common/enums';

export class ProfileDto {
  @Trim()
  @IsString()
  @Length(1, 100)
  fullName: string;

  @Trim()
  @IsString()
  @Matches(/^[a-zA-Z0-9_.-]{1,50}$/)
  username: string;
}

export class RegisterDto extends ProfileDto {
  @IsString()
  @Length(8, 72)
  password: string;

  @WhenProvided()
  @Matches(/^singer$/)
  role?: Role.Singer;
}

export class UpdateUserDto extends ProfileDto {
  @WhenProvided()
  @IsEnum(Role)
  role?: Role;
}

export class UsersQuery {
  @WhenProvided()
  @IsEnum(Role)
  role?: Role;

  @WhenProvided()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(MAX_ID)
  page?: number;
}
