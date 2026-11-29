import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Bodega } from './bodega.entity';

@Injectable()
export class BodegasService {
  constructor(
    @InjectRepository(Bodega)
    private readonly bodegaRepo: Repository<Bodega>,
  ) {}

  findAll(): Promise<Bodega[]> {
    return this.bodegaRepo.find();
  }

  create(datos: Partial<Bodega>): Promise<Bodega> {
    const bodega = this.bodegaRepo.create(datos);
    return this.bodegaRepo.save(bodega);
  }
}
