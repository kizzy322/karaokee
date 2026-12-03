import {
  Body, Controller, Delete, Get,
  HttpCode, Param, Patch, Post,
} from '@nestjs/common';
import { Operators, Public, Roles } from '../auth/auth.decorators';
import { Role } from '../entities';
import { GenreDto, IdPipe } from '../validation';
import { GenresService } from './genres.service';

@Controller('genres')
export class GenresController {
  constructor(private readonly genres: GenresService) {}

  @Public()
  @Get()
  list() {
    return this.genres.listGenres();
  }

  @Operators()
  @Post()
  create(@Body() dto: GenreDto) {
    return this.genres.createGenre(dto);
  }

  @Operators()
  @Patch(':id')
  rename(@Param('id', IdPipe) id: number, @Body() dto: GenreDto) {
    return this.genres.renameGenre(id, dto);
  }

  @Roles(Role.Admin)
  @HttpCode(204)
  @Delete(':id')
  remove(@Param('id', IdPipe) id: number) {
    return this.genres.removeGenre(id);
  }
}