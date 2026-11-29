import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { EntidadBase } from '../common/base.entity';
import { Almacen } from '../almacenes/almacen.entity';

@Entity('inv_bodegas')
@Index('uq_bodega', ['almacenId', 'codigo'], { unique: true })
export class Bodega extends EntidadBase {
  @Column({ name: 'almacen_id', type: 'varchar', length: 36 })
  almacenId: string;

  @ManyToOne(() => Almacen, { nullable: false, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'almacen_id' })
  almacen: Almacen;

  @Column({ length: 10, collation: 'utf8mb4_bin' })
  codigo: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  nombre: string | null;

  @Column({ default: true })
  activo: boolean;
}
