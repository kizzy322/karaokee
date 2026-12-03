import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToOne, PrimaryGeneratedColumn, Relation } from 'typeorm';
import { RequestStatus } from '../common/enums';
import { User } from '../users/user.entity';
import { Song } from '../songs/song.entity';
import { QueueEntry } from '../queue/queue-entry.entity';

@Entity('song_requests')
export class SongRequest {
  @PrimaryGeneratedColumn()
  requestId: number;

  @Column()
  userId: number;

  @Column()
  songId: number;

  @CreateDateColumn({ type: 'datetime', precision: 0 })
  requestDate: Date;

  @Column({ type: 'varchar', length: 20, default: RequestStatus.Pending })
  status: RequestStatus;

  @ManyToOne(() => User, (user) => user.requests, { nullable: false, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'userId' })
  user: Relation<User>;

  @ManyToOne(() => Song, (song) => song.requests, { nullable: false, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'songId' })
  song: Relation<Song>;

  @OneToOne(() => QueueEntry, (entry) => entry.request)
  queueEntry: Relation<QueueEntry>;
}
