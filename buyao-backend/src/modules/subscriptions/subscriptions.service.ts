import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { VerifySubscriptionDto } from './dto/verify-subscription.dto';

@Injectable()
export class SubscriptionsService {
  constructor(private readonly prisma: PrismaService) {}

  async verify(userId: string, dto: VerifySubscriptionDto) {
    // MVP: mock verify, later connect app store/google play APIs
    const originalTxId = `mock_${dto.provider}_${dto.receiptOrToken.slice(0, 12)}`;
    const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

    return this.prisma.subscription.upsert({
      where: {
        provider_originalTxId: {
          provider: dto.provider,
          originalTxId,
        },
      },
      create: {
        userId,
        provider: dto.provider,
        originalTxId,
        productId: 'buyao.pro.monthly',
        status: 'active',
        expiresAt,
        rawReceipt: { token: dto.receiptOrToken },
      },
      update: {
        status: 'active',
        expiresAt,
        rawReceipt: { token: dto.receiptOrToken },
      },
    });
  }

  async me(userId: string) {
    const sub = await this.prisma.subscription.findFirst({
      where: { userId },
      orderBy: { updatedAt: 'desc' },
    });

    return (
      sub || {
        status: 'expired',
        provider: null,
        productId: null,
        expiresAt: null,
      }
    );
  }
}
