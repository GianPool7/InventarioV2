import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Bodega } from './bodega.entity';
import { CreateBodegaDto } from './dto/create-bodega.dto';
import { UpdateBodegaDto } from './dto/update-bodega.dto';

@Injectable()
export class BodegasService {
  constructor(
    @InjectRepository(Bodega)
    private readonly bodegaRepo: Repository<Bodega>,
  ) {}

  findAll(): Promise<Bodega[]> {
    return this.bodegaRepo.find();
  }

  async findOne(id: string): Promise<Bodega> {
    const bodega = await this.bodegaRepo.findOne({
      where: { id },
      relations: { almacen: true },
    });
    if (!bodega) {
      throw new NotFoundException(`La bodega ${id} no existe`);
    }
    return bodega;
  }

  create(datos: CreateBodegaDto): Promise<Bodega> {
    const bodega = this.bodegaRepo.create(datos);
    return this.bodegaRepo.save(bodega);
  }

  async update(id: string, datos: UpdateBodegaDto): Promise<Bodega> {
    const bodega = await this.findOne(id);
    Object.assign(bodega, datos);
    return this.bodegaRepo.save(bodega);
  }

  async remove(id: string): Promise<void> {
    const bodega = await this.findOne(id);
    await this.bodegaRepo.remove(bodega);
  }
}
