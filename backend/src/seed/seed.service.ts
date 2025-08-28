import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { faker } from '@faker-js/faker';
import { User } from '../users/user.entity';
import { Contact } from '../contacts/contact.entity';
import { AuthService } from '../auth/auth.service';
import { UsersService } from '../users/users.service';

@Injectable()
export class SeedService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly authService: AuthService,
    private readonly usersService: UsersService,
    // private readonly contactRepository: Repository<Contact>,
  ) {}

  async run() {
    // await this.contactRepository.clear();
    // await this.userRepository.clear();

    // Seed new user data
    console.log("Seeding started!");
    const users = await Promise.all(
      Array.from({ length: 2 }, () => ({
        name: faker.person.fullName(),
        email: faker.internet.email(),
        password: faker.internet.password(),
      }))
      .map( async(user, index) => {
        let reg = await this.authService.register(user.email, user.name, user.password)
        if (index===1) {
          const admin = await this.usersService.makeAdmin(reg.user.id)
          if(admin) reg.user.role = admin.role
        }
         return {...user, ...reg.user, token: reg.token}
      })
    );
    
    const printNote = () => {
      const line = Array.from({length: 60}, () => '=').join('');
      console.log(
        line, 
        '\x1b[44m\x1b[37m\n NB: The passwords are NOT stored in the database WITHOUT hashing. They, as well as the tokens, are shown here so they can be used for login purposes.\x1b[0m',
        `\n${line}`
      );
    }
    printNote();
    console.log("Users:", users);
    printNote();
    console.log("Seeding done!");
    // await this.userRepository.save(users);
    //return users
  }
}