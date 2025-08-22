import {
  IsString,
  IsEmail,
  IsPhoneNumber,
  IsNotEmpty,
  IsOptional,
  Matches,
} from 'class-validator';
import { Transform, Type } from 'class-transformer';

export class CreateContactDto {
  @IsString()
  @IsNotEmpty()
  @Transform(({ value }) => value.trim())
  public readonly name: string;

  @IsOptional()
  @IsEmail({}, { message: 'Invalid email address' })
  public readonly email?: string;

  //@IsPhoneNumber('CA')
  @Matches(/^[+]?[0-9]{0,3}\W? ?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/im, {
    message: 'Invalid phone number format',
  })
  @IsOptional()
  @IsNotEmpty()
  @Transform(({ value }) => value.toString())
  public readonly phone?: string;
}
