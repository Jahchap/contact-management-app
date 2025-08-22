import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  Index,
} from 'typeorm';
import { User } from '../users/user.entity';

@Entity()
export class Contact {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index()
  @Column()
  name: string;

  @Index()
  @Column({ nullable: true })
  email: string;

  @Column({ nullable: true })
  phone: string;

  // stores "/uploads/filename.ext"
  @Column({ nullable: true })
  photo: string;

  @CreateDateColumn()
  createdAt: Date;

  @ManyToOne(() => User, (u) => u.contacts, {
    eager: true,
    onDelete: 'CASCADE',
  })
  owner: User;
}
