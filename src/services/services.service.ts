import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Service } from './entities/service.entity';
import { CreateServiceDto } from './dto/create-service.dto';

@Injectable()
export class ServicesService {
  constructor(
    @InjectRepository(Service)
    private readonly serviceRepository: Repository<Service>,
  ) {}

  async create(dto: CreateServiceDto, providerId: number): Promise<Service> {
    const service = this.serviceRepository.create({
      ...dto,
      provider: { id: providerId } as any,
    });
    return this.serviceRepository.save(service);
  }

  async findAllPublic() {
    const services = await this.serviceRepository.find({ relations: { provider: true } });
    return services.map(({ title, category, price, provider }) => ({
      title,
      category,
      price,
      freelancer: provider.name,
    }));
  }
}
