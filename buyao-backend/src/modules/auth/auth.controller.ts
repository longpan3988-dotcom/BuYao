import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AnonymousLoginDto } from './dto/anonymous-login.dto';

@Controller('v1/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('anonymous')
  anonymous(@Body() dto: AnonymousLoginDto) {
    return this.authService.anonymousLogin(dto);
  }
}
