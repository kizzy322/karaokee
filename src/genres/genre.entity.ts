import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Song } from '../songs/song.entity';

@Entity('genres')
export class Genre {
  @PrimaryGeneratedColumn()
  genreId: number;

  @Column({ length: 50, unique: true })
  genreName: string;

  @OneToMany(() => Song, (song) => song.genre)
  songs: Song[];
}
