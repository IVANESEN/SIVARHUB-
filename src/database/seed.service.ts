import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../users/entities/user.entity';

@Injectable()
export class SeedService implements OnModuleInit {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async onModuleInit() {
    const count = await this.userRepository.count();
    if (count === 0) {
      await this.userRepository.save([
        { email: 'ivan@freelancehub.com', name: 'Ivan Alessandro', password: '123456' },
        { email: 'maria@freelancehub.com', name: 'Maria Garcia', password: '123456' },
      ]);
    }
  }
}
