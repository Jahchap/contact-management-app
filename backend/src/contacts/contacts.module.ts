import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Contact } from './contact.entity';
import { ContactsService } from './contacts.service';
import { ContactsController } from './contacts.controller';
import { MailService } from '../mail/mail.service'

@Module({
  imports: [TypeOrmModule.forFeature([Contact])],
  providers: [ContactsService, MailService],
  controllers: [ContactsController],
  exports: [ContactsService, TypeOrmModule],
})
export class ContactsModule {}
