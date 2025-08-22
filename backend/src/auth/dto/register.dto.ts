import { IsEmail, IsNotEmpty, IsString, MinLength, Length } from 'class-validator';
import { Transform } from 'class-transformer';

export class RegisterDto {
  @IsString()
  @MinLength(2)
  @Transform(({ value }) => value.trim())
  public readonly name: string;

  @IsNotEmpty()
  @IsEmail({}, { message: 'Invalid email address' })
  public readonly email: string;

  @IsString()
  @Length(8, 20, { message: 'Password must be between 8 and 20 characters' })
  public readonly password: string;
}
