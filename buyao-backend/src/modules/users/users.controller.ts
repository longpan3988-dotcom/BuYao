import { Body, Controller, Get, Put, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { UpdateSettingsDto } from './dto/update-settings.dto';
import { UsersService } from './users.service';

@Controller('v1/users/me')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @UseGuards(JwtAuthGuard)
  @Get('settings')
  getSettings(@Req() req: any) {
    return this.usersService.getSettings(req.user.userId);
  }

  @UseGuards(JwtAuthGuard)
  @Put('settings')
  updateSettings(@Req() req: any, @Body() dto: UpdateSettingsDto) {
    return this.usersService.updateSettings(req.user.userId, dto);
  }
}
