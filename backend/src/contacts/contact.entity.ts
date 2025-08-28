import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';
import { Exclude } from 'class-transformer';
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
  
  @UpdateDateColumn()
  updatedAt: Date;

  @ManyToOne(() => User, (u) => u.contacts, {
    eager: true,
    onDelete: 'CASCADE',
  })
  owner: User;
  
  // @Index({ synchronize: false })
  //@Column({ type: 'tsvector', select: false, insert: false, update: false, synchronize: false, nullable: true, })
  @Exclude()
  @Column({ type: 'tsvector', select: false, insert: false, update: false, nullable: true, })
  search_vector: string
}
