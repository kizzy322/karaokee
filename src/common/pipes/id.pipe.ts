import { ArgumentMetadata, BadRequestException, PipeTransform } from '@nestjs/common';
import { MAX_ID } from '../validation/validation.helpers';

export class IdPipe implements PipeTransform {
  transform(value: string, metadata: ArgumentMetadata) {
    if (!/^[1-9]\d*$/.test(value) || Number(value) > MAX_ID) {
      throw new BadRequestException(`${metadata.data ?? 'id'} must be a positive integer`);
    }
    return Number(value);
  }
}
