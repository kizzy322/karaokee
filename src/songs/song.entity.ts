import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, Relation } from 'typeorm';
import { Genre } from '../genres/genre.entity';
import { SongRequest } from '../requests/song-request.entity';

@Entity('songs')
export class Song {
  @PrimaryGeneratedColumn()
  songId: number;

  @Column({ length: 150 })
  title: string;

  @Column({ length: 100 })
  artist: string;

  @Column()
  genreId: number;

  @Column({ length: 255 })
  filePath: string;

  @ManyToOne(() => Genre, (genre) => genre.songs, { nullable: false, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'genreId' })
  genre: Relation<Genre>;

  @OneToMany(() => SongRequest, (request) => request.song)
  requests: SongRequest[];
}
