import { IsPhoneNumber, IsString } from 'class-validator';

export class VerifyOtpDto {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @IsPhoneNumber()
  phone: string;

  @IsString()
  code: string;
}