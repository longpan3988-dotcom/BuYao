import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { VerifySubscriptionDto } from './dto/verify-subscription.dto';
import { SubscriptionsService } from './subscriptions.service';

@Controller('v1/subscriptions')
export class SubscriptionsController {
  constructor(private readonly subscriptionsService: SubscriptionsService) {}

  @UseGuards(JwtAuthGuard)
  @Post('verify')
  verify(@Req() req: any, @Body() dto: VerifySubscriptionDto) {
    return this.subscriptionsService.verify(req.user.userId, dto);
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  me(@Req() req: any) {
    return this.subscriptionsService.me(req.user.userId);
  }
}
