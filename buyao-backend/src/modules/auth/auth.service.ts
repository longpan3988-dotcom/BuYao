import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../../prisma/prisma.service';
import { AnonymousLoginDto } from './dto/anonymous-login.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  async anonymousLogin(dto: AnonymousLoginDto) {
    const user = await this.prisma.user.upsert({
      where: { anonId: dto.anonId },
      update: {},
      create: { anonId: dto.anonId },
    });

    await this.prisma.device.create({
      data: {
        userId: user.id,
        platform: dto.platform,
        deviceFingerprint: dto.deviceFingerprint,
        lastSeenAt: new Date(),
      },
    });

    const payload = { sub: user.id, anonId: user.anonId || undefined };
    const accessToken = await this.jwtService.signAsync(payload, {
      secret: process.env.JWT_ACCESS_SECRET || 'replace_me_access',
      expiresIn: (process.env.JWT_ACCESS_EXPIRES || '15m') as any,
    });
    const refreshToken = await this.jwtService.signAsync(payload, {
      secret: process.env.JWT_REFRESH_SECRET || 'replace_me_refresh',
      expiresIn: (process.env.JWT_REFRESH_EXPIRES || '30d') as any,
    });

    return {
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        anonId: user.anonId,
      },
    };
  }
}
