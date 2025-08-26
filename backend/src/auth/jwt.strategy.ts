import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { UsersService } from '../users/users.service';
import { JwtConstants } from '../constants/jwt.constant.injectable';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private usersService: UsersService,
    private jwtConstants: JwtConstants,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      /*jwtFromRequest: ExtractJwt.fromExtractors([
        ExtractJwt.fromAuthHeaderAsBearerToken(),
      ]),*/
      ignoreExpiration: false,
      secretOrKey: jwtConstants.all().JWT_SECRET,
    });
  }

  async validate(payload: any) {
    // const user = await this.usersService.findById(payload.sub)
    const user = await this.usersService.validateUserById(payload.sub)
    if(!user) return null
    return { userId: payload.sub, email: payload.email, role: payload.role };
  }
}
