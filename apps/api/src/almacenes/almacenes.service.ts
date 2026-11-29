import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Almacen } from "./almacen.entity";

@Injectable()
export class AlmacenesService{
    constructor(
        @InjectRepository(Almacen)
        private readonly almacenRepo: Repository<Almacen>,
    ){}

    findAll(): Promise<Almacen[]>{
        return this.almacenRepo.find();
    }

    create(datos:Partial<Almacen>): Promise<Almacen>{
        const almacen = this.almacenRepo.create(datos);
        return this.almacenRepo.save(almacen);
    }
}