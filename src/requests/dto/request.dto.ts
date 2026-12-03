import { IsEnum, IsInt, Max, Min } from 'class-validator';
import { MAX_ID } from '../../common/validation/validation.helpers';
import { RequestStatus } from '../../common/enums';

export class CreateRequestDto {
  @IsInt()
  @Min(1)
  @Max(MAX_ID)
  songId: number;
}

export class RequestStatusDto {
  @IsEnum(RequestStatus)
  status: RequestStatus;
}
