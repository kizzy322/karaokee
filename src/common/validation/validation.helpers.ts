import { Transform } from 'class-transformer';
import { ValidateIf } from 'class-validator';

export const MAX_ID = 2147483647;
export const Trim = () => Transform(({ value }) => typeof value === 'string' ? value.trim() : value);
export const WhenProvided = () => ValidateIf((_object, value) => value !== undefined);
