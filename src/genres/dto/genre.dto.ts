import { IsString, Length } from 'class-validator';
import { Trim } from '../../common/validation/validation.helpers';

export class GenreDto {
  @Trim()
  @IsString()
  @Length(1, 50)
  genreName: string;
}
