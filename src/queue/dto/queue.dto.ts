import { IsEnum, IsInt, Max, Min } from 'class-validator';
import { MAX_ID, WhenProvided } from '../../common/validation/validation.helpers';
import { QueueStatus } from '../../common/enums';

export class CreateQueueDto {
  @IsInt()
  @Min(1)
  @Max(MAX_ID)
  requestId: number;

  @IsInt()
  @Min(1)
  @Max(MAX_ID)
  queuePosition: number;
}

export class UpdateQueueDto {
  @WhenProvided()
  @IsInt()
  @Min(1)
  @Max(MAX_ID)
  queuePosition?: number;

  @WhenProvided()
  @IsEnum(QueueStatus)
  queueStatus?: QueueStatus;
}
