import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Role } from '../common/enums';
import { SongRequest } from '../requests/song-request.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  userId: number;

  @Column({ length: 100 })
  fullName: string;

  @Column({ length: 50, unique: true })
  username: string;

  @Column({ length: 255, select: false })
  password: string;

  @Column({ type: 'varchar', length: 20, default: Role.Singer })
  role: Role;

  @OneToMany(() => SongRequest, (request) => request.user)
  requests: SongRequest[];
}
