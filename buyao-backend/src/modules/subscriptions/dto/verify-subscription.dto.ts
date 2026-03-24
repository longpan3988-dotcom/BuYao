import { IsIn, IsString, MinLength } from 'class-validator';

export class VerifySubscriptionDto {
  @IsIn(['app_store', 'google_play', 'stripe'])
  provider: 'app_store' | 'google_play' | 'stripe';

  @IsString()
  @MinLength(10)
  receiptOrToken: string;
}
