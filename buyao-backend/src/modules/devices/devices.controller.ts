import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { HeartbeatDto } from './dto/heartbeat.dto';
import { DevicesService } from './devices.service';

@Controller('v1/devices')
export class DevicesController {
  constructor(private readonly devicesService: DevicesService) {}

  @UseGuards(JwtAuthGuard)
  @Post('heartbeat')
  heartbeat(@Req() req: any, @Body() dto: HeartbeatDto) {
    return this.devicesService.heartbeat(req.user.userId, dto);
  }
}
