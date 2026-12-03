import {
  Body, Controller, Delete, Get,
  HttpCode, Param, Patch, Post,
} from '@nestjs/common';
import { Actor, Operators, Public } from '../auth/auth.decorators';
import { User } from '../entities';
import {
  CreateQueueDto,
  IdPipe,
  UpdateQueueDto,
} from '../validation';
import { QueueService } from './queue.service';

@Operators()
@Controller('queue')
export class QueueController {
  constructor(private readonly queue: QueueService) {}

  @Public()
  @Get()
  list() {
    return this.queue.list();
  }

  @Post()
  create(@Body() dto: CreateQueueDto, @Actor() actor: User) {
    return this.queue.create(dto, actor);
  }

  @Patch(':id')
  update(
    @Param('id', IdPipe) id: number,
    @Body() dto: UpdateQueueDto,
    @Actor() actor: User,
  ) {
    return this.queue.update(id, dto, actor);
  }

  @HttpCode(204)
  @Delete(':id')
  remove(@Param('id', IdPipe) id: number, @Actor() actor: User) {
    return this.queue.remove(id, actor);
  }
}