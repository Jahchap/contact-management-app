import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { ConfigService } from '@nestjs/config';
import { UsersModule } from '../users/users.module';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtStrategy } from './jwt.strategy';
import { JwtConstants } from '../constants/jwt.constant.injectable';

@Module({
  imports: [
    UsersModule,
    PassportModule,
    JwtModule.registerAsync({
      imports: [],
      useClass: JwtConstants,
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy, JwtConstants],
  exports: [AuthService],
})
export class AuthModule {}
