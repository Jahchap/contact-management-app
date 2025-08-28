import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private repo: Repository<User>) {}

  async findByEmail(email: string) {
    return await this.repo.findOne({ where: { email } });
  }

  async findById(id: string) {
    return await this.repo.findOne({ where: { id } });
  }

  async create(data: Partial<User>) {
    const user = await this.repo.create(data);
    return this.repo.save(user);
  }
  
  async makeAdmin(userId: string) {
    const user = await this.findById(userId);
    if(user) {
      user.role = 'admin';
      return this.repo.save(user)
    }
    return null
  }

  async all() {
    return await this.repo.find();
  }

  async validateUserById(userId: string): Promise<boolean> {
    const user = await this.findById(userId);
    if (user) {
      return true;
    } else {
      return false;
    }
  }
}
