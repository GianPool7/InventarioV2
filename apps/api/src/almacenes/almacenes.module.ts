import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Almacen } from "./almacen.entity";
import {AlmacenesService} from './almacenes.service';
import { AlmacenesController } from './almacenes.controller';

@Module({
    imports: [TypeOrmModule.forFeature([Almacen])],
    providers: [AlmacenesService],
    controllers: [AlmacenesController],
})

export class AlmacenesModule {}