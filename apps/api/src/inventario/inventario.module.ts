import { Module } from '@nestjs/common';
import { AlmacenesModule } from '../almacenes/almacenes.module';
import { BodegasModule } from '../bodegas/bodegas.module';
import { UbicacionesModule } from '../ubicaciones/ubicaciones.module';

@Module({
  imports: [AlmacenesModule, BodegasModule, UbicacionesModule],
})
export class InventarioModule {}
