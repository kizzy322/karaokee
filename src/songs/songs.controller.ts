import {
  Body, Controller, Delete, Get, HttpCode,
  Param, Patch, Post, Query,
} from '@nestjs/common';
import { Operators, Public, Roles } from '../auth/auth.decorators';
import { Role } from '../entities';
import { IdPipe, SongDto, SongsQuery, UpdateSongDto } from '../validation';
import { SongsService } from './songs.service';

@Controller('songs')
export class SongsController {
  constructor(private readonly songs: SongsService) {}

  @Public()
  @Get()
  list(@Query() query: SongsQuery) {
    return this.songs.listSongs(query);
  }

  @Public()
  @Get(':id')
  get(@Param('id', IdPipe) id: number) {
    return this.songs.getSong(id);
  }

  @Operators()
  @Post()
  create(@Body() dto: SongDto) {
    return this.songs.createSong(dto);
  }

  @Operators()
  @Patch(':id')
  update(@Param('id', IdPipe) id: number, @Body() dto: UpdateSongDto) {
    return this.songs.updateSong(id, dto);
  }

  @Roles(Role.Admin)
  @HttpCode(204)
  @Delete(':id')
  remove(@Param('id', IdPipe) id: number) {
    return this.songs.removeSong(id);
  }
}