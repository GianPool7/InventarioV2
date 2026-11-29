import { Body, Controller, Get, Post } from '@nestjs/common';
import { BodegasService } from './bodegas.service';
import { Bodega } from './bodega.entity';
import { CreateBodegaDto } from './dto/create-bodega.dto';

@Controller('bodegas')
export class BodegasController {
  constructor(private readonly bodegasService: BodegasService) {}

  @Get()
  findAll(): Promise<Bodega[]> {
    return this.bodegasService.findAll();
  }

  @Post()
  create(@Body() datos: CreateBodegaDto): Promise<Bodega> {
    return this.bodegasService.create(datos);
  }
}
