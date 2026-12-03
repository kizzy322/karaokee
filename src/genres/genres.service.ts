import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Genre } from '../entities';
import { GenreDto } from '../validation';

@Injectable()
export class GenresService {
  constructor(
    @InjectRepository(Genre)
    private readonly genres: Repository<Genre>,
  ) {}

  listGenres() {
    return this.genres.find({
      order: { genreId: 'ASC' },
    });
  }

  createGenre(dto: GenreDto) {
    return this.genres.save(this.genres.create(dto));
  }

  async getGenre(genreId: number) {
    const genre = await this.genres.findOneBy({ genreId });

    if (!genre) {
      throw new NotFoundException('Genre not found');
    }

    return genre;
  }

  async renameGenre(genreId: number, dto: GenreDto) {
    await this.getGenre(genreId);
    await this.genres.update(genreId, dto);

    return this.getGenre(genreId);
  }

  async removeGenre(genreId: number) {
    const result = await this.genres.delete(genreId);

    if (!result.affected) {
      throw new NotFoundException('Genre not found');
    }
  }
}