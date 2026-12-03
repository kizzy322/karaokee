import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { compare } from 'bcryptjs';
import { Repository } from 'typeorm';
import { User } from '../entities';
import { LoginDto } from '../validation';
import { audit } from './auth.decorators';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly users: Repository<User>,
    private readonly jwt: JwtService,
  ) {}

  async login(dto: LoginDto) {
    const user = await this.users
      .createQueryBuilder('user')
      .addSelect('user.password')
      .where('user.username = :username', {
        username: dto.username,
      })
      .getOne();

    if (
      !user ||
      Buffer.byteLength(dto.password, 'utf8') > 72 ||
      !(await compare(dto.password, user.password))
    ) {
      audit.warn('Login rejected');
      throw new UnauthorizedException('Invalid username or password');
    }

    const accessToken = await this.jwt.signAsync({
      sub: user.userId,
      role: user.role,
    });

    audit.log(`Login userId=${user.userId}`);

    return {
      accessToken,
      tokenType: 'Bearer',
      expiresIn: 3600,
      user: {
        userId: user.userId,
        fullName: user.fullName,
        username: user.username,
        role: user.role,
      },
    };
  }
}