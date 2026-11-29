import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Bodega } from './bodega.entity';
import { BodegasService } from './bodegas.service';
import { BodegasController } from './bodegas.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Bodega])],
  providers: [BodegasService],
  controllers: [BodegasController],
})
export class BodegasModule {}
