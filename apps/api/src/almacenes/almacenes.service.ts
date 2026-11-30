import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Almacen } from './almacen.entity';
import { CreateAlmacenDto } from './dto/create-almacen.dto';
import { UpdateAlmacenDto } from './dto/update-almacen.dto';

@Injectable()
export class AlmacenesService {
  constructor(
    @InjectRepository(Almacen)
    private readonly almacenRepo: Repository<Almacen>,
  ) {}

  findAll(): Promise<Almacen[]> {
    return this.almacenRepo.find();
  }

  async findOne(id: string): Promise<Almacen> {
    const almacen = await this.almacenRepo.findOneBy({ id });
    if (!almacen) {
      throw new NotFoundException(`El almacén ${id} no existe`);
    }
    return almacen;
  }

  create(datos: CreateAlmacenDto): Promise<Almacen> {
    const almacen = this.almacenRepo.create(datos);
    return this.almacenRepo.save(almacen);
  }

  async update(id: string, datos: UpdateAlmacenDto): Promise<Almacen> {
    const almacen = await this.findOne(id);
    Object.assign(almacen, datos);
    return this.almacenRepo.save(almacen);
  }

  async remove(id: string): Promise<void> {
    const almacen = await this.findOne(id);
    await this.almacenRepo.remove(almacen);
  }
}
