import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class ConfigsService {
  constructor(private readonly prisma: PrismaService) {}

  async getConfigs(keys?: string[]) {
    const where = keys?.length ? { key: { in: keys } } : undefined;
    return this.prisma.remoteConfig.findMany({ where, orderBy: { key: 'asc' } });
  }
}
