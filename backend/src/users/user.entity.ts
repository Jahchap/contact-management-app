import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToMany,
} from 'typeorm';
import { Exclude } from 'class-transformer';
import { Contact } from '../contacts/contact.entity';

export type Role = 'user' | 'admin';

@Entity()
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column()
  name: string;

  @Exclude()
  @Column()
  passwordHash: string;

  @Column({ type: 'varchar', default: 'user' })
  role: Role;

  @CreateDateColumn()
  createdAt: Date;

  @OneToMany(() => Contact, (c) => c.owner)
  contacts: Contact[];
}
