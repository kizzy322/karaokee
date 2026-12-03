import {
  Body, Controller, Delete, Get,
  HttpCode, Param, Patch, Post,
} from '@nestjs/common';
import { Actor, Operators } from '../auth/auth.decorators';
import { User } from '../entities';
import {
  CreateRequestDto,
  IdPipe,
  RequestStatusDto,
} from '../validation';
import { RequestsService } from './requests.service';

@Controller('song-requests')
export class RequestsController {
  constructor(private readonly requests: RequestsService) {}

  @Operators()
  @Get()
  list() {
    return this.requests.list();
  }

  @Post()
  create(@Body() dto: CreateRequestDto, @Actor() actor: User) {
    return this.requests.create(dto, actor);
  }

  @Operators()
  @Patch(':id')
  update(
    @Param('id', IdPipe) id: number,
    @Body() dto: RequestStatusDto,
  ) {
    return this.requests.update(id, dto);
  }

  @HttpCode(204)
  @Delete(':id')
  remove(@Param('id', IdPipe) id: number, @Actor() actor: User) {
    return this.requests.remove(id, actor);
  }
}