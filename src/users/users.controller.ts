import {
  Body, Controller, Delete, Get, HttpCode,
  Param, Post, Put, Query,
} from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { Actor, Operators, Public, Roles } from '../auth/auth.decorators';
import { Role, User } from '../entities';
import { IdPipe, RegisterDto, UpdateUserDto, UsersQuery } from '../validation';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly users: UsersService) {}

  @Operators()
  @Get()
  list(@Query() query: UsersQuery) {
    return this.users.list(query);
  }

  @Get(':id')
  get(@Param('id', IdPipe) id: number, @Actor() actor: User) {
    return this.users.get(id, actor);
  }

  @Public()
  @Throttle({ default: { limit: 12, ttl: 60_000 } })
  @Post()
  register(@Body() dto: RegisterDto) {
    return this.users.register(dto);
  }

  @Put(':id')
  replace(
    @Param('id', IdPipe) id: number,
    @Body() dto: UpdateUserDto,
    @Actor() actor: User,
  ) {
    return this.users.replace(id, dto, actor);
  }

  @Roles(Role.Admin)
  @HttpCode(204)
  @Delete(':id')
  remove(@Param('id', IdPipe) id: number, @Actor() actor: User) {
    return this.users.remove(id, actor);
  }
}