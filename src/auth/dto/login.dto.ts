import { IsNotEmpty, IsString, Matches, MaxLength } from 'class-validator';
import { Trim } from '../../common/validation/validation.helpers';

export class LoginDto {
  @Trim()
  @IsString()
  @Matches(/^[a-zA-Z0-9_.-]{1,50}$/)
  username: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(72)
  password: string;
}
