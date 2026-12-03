import { Type } from 'class-transformer';
import { IsInt, IsString, Length, Max, Min } from 'class-validator';
import { MAX_ID, Trim, WhenProvided } from '../../common/validation/validation.helpers';

export class SongDto {
  @Trim()
  @IsString()
  @Length(1, 150)
  title: string;

  @Trim()
  @IsString()
  @Length(1, 100)
  artist: string;

  @IsInt()
  @Min(1)
  @Max(MAX_ID)
  genreId: number;

  @Trim()
  @IsString()
  @Length(1, 255)
  filePath: string;
}

export class UpdateSongDto {
  @WhenProvided()
  @Trim()
  @IsString()
  @Length(1, 150)
  title?: string;

  @WhenProvided()
  @Trim()
  @IsString()
  @Length(1, 100)
  artist?: string;

  @WhenProvided()
  @IsInt()
  @Min(1)
  @Max(MAX_ID)
  genreId?: number;

  @WhenProvided()
  @Trim()
  @IsString()
  @Length(1, 255)
  filePath?: string;
}

export class SongsQuery {
  @WhenProvided()
  @Trim()
  @IsString()
  @Length(1, 150)
  search?: string;

  @WhenProvided()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(MAX_ID)
  genreId?: number;

  @WhenProvided()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(MAX_ID)
  page?: number;
}
