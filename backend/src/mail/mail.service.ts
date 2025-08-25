import { Injectable } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';

@Injectable()
export class MailService {
  constructor(private readonly mailer: MailerService) {}

  async sendContactCreated(to: string, contactName: string, isCreate=true) {
    await this.mailer.sendMail({
      to,
      subject: `${isCreate? 'New contact created': 'Contact updated'}`,
      text: `You ${isCreate? "created a new contact:" : "updated"} ${contactName}`,
    });
  }
  
  async sendContactDeleted(to: string, contactName: string) {
    await this.mailer.sendMail({
      to,
      subject: 'Contact deleted',
      text: `You this contact: ${contactName}`,
    });
  }
}
