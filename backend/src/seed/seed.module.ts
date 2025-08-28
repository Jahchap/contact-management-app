import { Module } from '@nestjs/common';
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { DataSource, DataSourceOptions } from "typeorm";
import { SeedService } from './seed.service';
import { AuthModule } from '../auth/auth.module';
import { UsersModule } from '../users/users.module';
import { ContactsModule } from '../contacts/contacts.module';
import { MailModule } from '../mail/mail.module';
import { User } from '../users/user.entity';
import { Contact } from '../contacts/contact.entity';
import { dataSourceOptions } from '../config/typeorm-config.service';

const dSource = {...dataSourceOptions, entities: [User, Contact], migrations: []}

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot(dSource as TypeOrmModuleOptions),
    AuthModule,
    UsersModule,
    // ContactsModule,
    // MailModule,
  ],
  providers: [SeedService],
})

/*
@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      useFactory: () => dSource as TypeOrmModuleOptions,
      dataSourceFactory: async (options) => await new DataSource(options as DataSourceOptions).initialize(),
    }),
    AuthModule,
    UsersModule,
    ContactsModule,
    MailModule,
  ],
  providers: [SeedService],
})
*/

export class SeedModule {}
