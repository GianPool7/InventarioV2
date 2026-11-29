import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { EntidadBase } from '../common/base.entity';
import { Bodega } from '../bodegas/bodega.entity';

@Entity('inv_ubicaciones')
@Index('uq_ubicacion', ['bodegaId', 'rack', 'nivel', 'posicion'], {
  unique: true,
})
export class Ubicacion extends EntidadBase {
  @Column({ name: 'bodega_id', type: 'varchar', length: 36 })
  bodegaId: string;

  @ManyToOne(() => Bodega, { nullable: false, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'bodega_id' })
  bodega: Bodega;

  @Column({ length: 10, collation: 'utf8mb4_bin', default: '' })
  rack: string;

  @Column({ length: 10, collation: 'utf8mb4_bin', default: '' })
  nivel: string;

  @Column({ length: 10, collation: 'utf8mb4_bin', default: '' })
  posicion: string;

  @Column({ default: true })
  activo: boolean;
}
