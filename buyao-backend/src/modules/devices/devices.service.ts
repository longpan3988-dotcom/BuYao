import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { HeartbeatDto } from './dto/heartbeat.dto';

@Injectable()
export class DevicesService {
  constructor(private readonly prisma: PrismaService) {}

  async heartbeat(userId: string, dto: HeartbeatDto) {
    const device = await this.prisma.device.findFirst({
      where: { id: dto.deviceId, userId },
    });

    if (!device) throw new NotFoundException('device not found');

    return this.prisma.device.update({
      where: { id: dto.deviceId },
      data: { appVersion: dto.appVersion, lastSeenAt: new Date() },
    });
  }
}
