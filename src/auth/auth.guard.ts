import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Role, User } from '../entities';
import {
  PUBLIC,
  ROLES,
  AuthenticatedRequest,
} from './auth.decorators';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly jwt: JwtService,
    @InjectRepository(User)
    private readonly users: Repository<User>,
  ) {}

  async canActivate(context: ExecutionContext) {
    const target = [
      context.getHandler(),
      context.getClass(),
    ];

    if (
      this.reflector.getAllAndOverride<boolean>(
        PUBLIC,
        target,
      )
    ) {
      return true;
    }

    const request = context
      .switchToHttp()
      .getRequest<AuthenticatedRequest>();

    const token = request.headers.authorization
      ?.match(/^Bearer (\S+)$/i)?.[1];

    if (!token) {
      throw new UnauthorizedException(
        'Authentication required',
      );
    }

    let userId: number;

    try {
      const payload = await this.jwt.verifyAsync<{
        sub: number;
      }>(token, {
        algorithms: ['HS256'],
      });

      userId = payload.sub;
    } catch {
      throw new UnauthorizedException(
        'Invalid or expired token',
      );
    }

    if (!Number.isInteger(userId) || userId < 1) {
      throw new UnauthorizedException('Invalid token');
    }

    const actor = await this.users.findOneBy({ userId });

    if (!actor) {
      throw new UnauthorizedException(
        'Account no longer exists',
      );
    }

    const allowed =
      this.reflector.getAllAndOverride<Role[]>(
        ROLES,
        target,
      );

    if (allowed && !allowed.includes(actor.role)) {
      throw new ForbiddenException('Insufficient access');
    }

    request.actor = actor;

    return true;
  }
}