// src/user/user.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThanOrEqual } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  // 1. Operation: Create a user
  async create(userDto: { country?: string }): Promise<User> {
    const newUser = this.usersRepository.create(userDto);
    // uniqueId and joiningDate will be populated by their defaults on save
    return this.usersRepository.save(newUser);
  }

  // 2. Operation: Modify the country of an existing user.
  async updateCountry(id: number, newCountry: string): Promise<User> {
    const user = await this.usersRepository.findOneBy({ id });

    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found.`);
    }

    user.country = newCountry;
    return this.usersRepository.save(user);
  }

  // 3. Operation: Retrieve users by their joining date (Example: users who joined on/before a specific date)
  async findByJoiningDate(maxDate: Date): Promise<User[]> {
    return this.usersRepository.find({
      where: {
        joiningDate: LessThanOrEqual(maxDate),
      },
    });
  }

  // 4. Operation: Retrieve users with the default country value ('Unknown')
  async findDefaultCountryUsers(): Promise<User[]> {
    return this.usersRepository.find({
      where: {
        country: 'Unknown',
      },
    });
  }

  //user(1)-create user by fullName
  async createBYFullname(fullName): Promise<User> {
    const newUser = this.usersRepository.create({ fullName });
    // uniqueId and joiningDate will be populated by their defaults on save
    return this.usersRepository.save(newUser);
  }
}
