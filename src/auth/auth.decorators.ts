import {
  createParamDecorator,
  ExecutionContext,
  Logger,
  SetMetadata,
} from '@nestjs/common';
import type { Request } from 'express';
import { Role, User } from '../entities';

export const PUBLIC = 'public';
export const ROLES = 'roles';

export const Public = () => SetMetadata(PUBLIC, true);

export const Roles = (...roles: Role[]) =>
  SetMetadata(ROLES, roles);

export const Operators = () =>
  Roles(Role.Staff, Role.Admin);

export const isOperator = (user: User) =>
  user.role === Role.Staff || user.role === Role.Admin;

export const audit = new Logger('Audit');

export type AuthenticatedRequest = Request & {
  actor?: User;
};

export const Actor = createParamDecorator(
  (_data, context: ExecutionContext) =>
    context
      .switchToHttp()
      .getRequest<AuthenticatedRequest>().actor,
);