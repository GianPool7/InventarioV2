import { Body, Controller, Get, Post } from '@nestjs/common';
import { UbicacionesService } from './ubicaciones.service';
import { Ubicacion } from './ubicacion.entity';
import { CreateUbicacionDto } from './dto/create-ubicacion.dto';

@Controller('ubicaciones')
export class UbicacionesController {
  constructor(private readonly ubicacionesService: UbicacionesService) {}

  @Get()
  findAll(): Promise<Ubicacion[]> {
    return this.ubicacionesService.findAll();
  }

  @Post()
  create(@Body() datos: CreateUbicacionDto): Promise<Ubicacion> {
    return this.ubicacionesService.create(datos);
  }
}
