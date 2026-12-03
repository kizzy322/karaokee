import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Song } from '../entities';
import { SongDto, SongsQuery, UpdateSongDto } from '../validation';
import { GenresService } from '../genres/genres.service';

@Injectable()
export class SongsService {
  constructor(
    @InjectRepository(Song)
    private readonly songs: Repository<Song>,
    private readonly genres: GenresService,
  ) {}

  listSongs({ search, genreId, page }: SongsQuery) {
    const query = this.songs
      .createQueryBuilder('song')
      .orderBy('song.songId', 'ASC');

    if (search) {
      query.andWhere(
        '(LOCATE(:search, song.title) > 0 OR LOCATE(:search, song.artist) > 0)',
        { search },
      );
    }

    if (genreId !== undefined) {
      query.andWhere('song.genreId = :genreId', { genreId });
    }

    if (page !== undefined) {
      query.skip((page - 1) * 20).take(20);
    }

    return query.getMany();
  }

  async getSong(songId: number) {
    const song = await this.songs.findOneBy({ songId });

    if (!song) {
      throw new NotFoundException('Song not found');
    }

    return song;
  }

  async createSong(dto: SongDto) {
    await this.genres.getGenre(dto.genreId);
    return this.songs.save(this.songs.create(dto));
  }

  async updateSong(songId: number, dto: UpdateSongDto) {
    if (Object.values(dto).every(value => value === undefined)) {
      throw new BadRequestException('Provide at least one song field');
    }

    await this.getSong(songId);

    if (dto.genreId !== undefined) {
      await this.genres.getGenre(dto.genreId);
    }

    await this.songs.update(songId, dto);
    return this.getSong(songId);
  }

  async removeSong(songId: number) {
    const result = await this.songs.delete(songId);

    if (!result.affected) {
      throw new NotFoundException('Song not found');
    }
  }
}