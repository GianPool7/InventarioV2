import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AlmacenesService } from './almacenes.service';
import { Almacen } from './almacen.entity';
import { CreateAlmacenDto } from './dto/create-almacen.dto';
import { UpdateAlmacenDto } from './dto/update-almacen.dto';

@ApiTags('almacenes')
@Controller('almacenes')
export class AlmacenesController {
  constructor(private readonly almacenesService: AlmacenesService) {}

  @Get()
  findAll(): Promise<Almacen[]> {
    return this.almacenesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string): Promise<Almacen> {
    return this.almacenesService.findOne(id);
  }

  @Post()
  create(@Body() datos: CreateAlmacenDto): Promise<Almacen> {
    return this.almacenesService.create(datos);
  }

  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() datos: UpdateAlmacenDto,
  ): Promise<Almacen> {
    return this.almacenesService.update(id, datos);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseUUIDPipe) id: string): Promise<void> {
    return this.almacenesService.remove(id);
  }
}
