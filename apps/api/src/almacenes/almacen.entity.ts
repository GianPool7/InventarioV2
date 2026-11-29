import { Column, Entity, Index} from 'typeorm';
import { EntidadBase } from '../common/base.entity';

@Entity('inv_almacenes')
export class Almacen extends EntidadBase{
    @Index('uq_almacen_codigo',{unique:true})
    @Column({length:10,collation:'utf8mb4_bin'})
    codigo:string;

    @Column({length:120})
    nombre:string;

    @Column({type:'varchar',length:255,nullable:true})
    descripcion: string | null;

    @Column({type:'varchar',length:255,nullable:true})
    direccion:string | null;

    @Column({default:true})
    activo:boolean
    
}