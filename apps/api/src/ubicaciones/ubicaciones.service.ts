import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Ubicacion } from './ubicacion.entity';

@Injectable()
export class UbicacionesService {
  constructor(
    @InjectRepository(Ubicacion)
    private readonly ubicacionRepo: Repository<Ubicacion>,
  ) {}

  findAll(): Promise<Ubicacion[]> {
    return this.ubicacionRepo.find();
  }

  create(datos: Partial<Ubicacion>): Promise<Ubicacion> {
    const ubicacion = this.ubicacionRepo.create(datos);
    return this.ubicacionRepo.save(ubicacion);
  }
}
