import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn, Relation } from 'typeorm';
import { QueueStatus } from '../common/enums';
import { SongRequest } from '../requests/song-request.entity';

@Entity('queue')
export class QueueEntry {
  @PrimaryGeneratedColumn()
  queueId: number;

  @Column()
  requestId: number;

  @Column()
  queuePosition: number;

  @Column({ type: 'varchar', length: 20, default: QueueStatus.Waiting })
  queueStatus: QueueStatus;

  @OneToOne(() => SongRequest, (request) => request.queueEntry, { nullable: false, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'requestId' })
  request: Relation<SongRequest>;
}
