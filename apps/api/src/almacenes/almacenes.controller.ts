import { Body, Controller, Get, Post } from '@nestjs/common';
import { AlmacenesService } from './almacenes.service';
import { Almacen } from './almacen.entity';
import { CreateAlmacenDto } from './dto/create-almacen.dto';

@Controller('almacenes')
export class AlmacenesController{
    constructor(private readonly almacenesService: AlmacenesService){}

    @Get()
    findAll(): Promise<Almacen[]>{
        return this.almacenesService.findAll();
    }

    @Post()
    create(@Body() datos:CreateAlmacenDto):Promise<Almacen>{
        return this.almacenesService.create(datos);
    }

}