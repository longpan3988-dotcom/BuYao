import { IsString, MinLength } from 'class-validator';

export class HeartbeatDto {
  @IsString()
  @MinLength(8)
  deviceId: string;

  @IsString()
  appVersion: string;
}
