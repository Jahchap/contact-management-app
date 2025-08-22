import { Injectable } from '@nestjs/common';
import { JwtModuleOptions, JwtOptionsFactory } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class JwtConstants implements JwtOptionsFactory {
  constructor(private configService: ConfigService) {}

  all(): any {
    return {
      JWT_SECRET: this.configService.get<string>('JWT_SECRET'),
      JWT_EXPIRES_IN: this.configService.get<string>('JWT_EXPIRES_IN'),
    };
  }

  createJwtOptions(): JwtModuleOptions {
    return {
      secret: this.all().JWT_SECRET,
      signOptions: {
        expiresIn: this.all().JWT_EXPIRES_IN,
      },
    };
  }
}
