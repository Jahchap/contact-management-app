import { Module } from '@nestjs/common';
import { MailerModule } from '@nestjs-modules/mailer';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MailService } from './mail.service';

/*
@Module({
  imports: [
    MailerModule.forRoot({
      transport: {
        host: process.env.SMTP_HOST || 'sandbox.smtp.mailtrap.io',
        port: Number(process.env.SMTP_PORT || 2525),
        auth: {
          user: process.env.SMTP_USER || '4b51a6ad50641c',
          pass: process.env.SMTP_PASS || 'd9faa6ff1aa47e',
        },
      },
      defaults: { from: '"Contact App" <no-reply@contactapp.com>' },
    }),
  ],
  providers: [MailService],
  exports: [MailService],
})
*/
@Module({
  imports: [
    ConfigModule, 
    MailerModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => {
      // console.log({HOST: process.env.SMTP_HOST})
      return  ({
          transport: {
            host: configService.get<string>('SMTP_HOST'),
            port: configService.get<number>('SMTP_PORT'),
            // secure: configService.get<boolean>('MAIL_SECURE'),
            auth: {
              user: configService.get<string>('SMTP_USER'),
              pass: configService.get<string>('SMTP_PASS'),
            },
          },
          defaults: {
            // from: configService.get<string>('MAIL_FROM'),
            from: '"Contact App" <no-reply@contactapp.com>',
          },
          /* template: {
            dir: join(__dirname, '..', 'templates'),
            adapter: new HandlebarsAdapter(),
            options: {
              strict: true,
            },
          }, */
        })
      },
      inject: [ConfigService],
    }),
  ],
})
export class MailModule {}
