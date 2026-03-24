import { IsIn, IsString, MinLength } from 'class-validator';

export class AnonymousLoginDto {
  @IsString()
  @MinLength(8)
  anonId: string;

  @IsString()
  @MinLength(8)
  deviceFingerprint: string;

  @IsIn(['ios', 'android'])
  platform: 'ios' | 'android';
}
