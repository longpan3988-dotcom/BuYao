import { Controller, Get, Query } from '@nestjs/common';
import { ConfigsService } from './configs.service';

@Controller('v1/configs')
export class ConfigsController {
  constructor(private readonly configsService: ConfigsService) {}

  @Get()
  getConfigs(@Query('keys') keys?: string) {
    const parsed = keys?.split(',').map((k) => k.trim()).filter(Boolean);
    return this.configsService.getConfigs(parsed);
  }
}
