import { OmitType, PartialType } from '@nestjs/swagger';
import { CreateBodegaDto } from './create-bodega.dto';

// Al editar, todos los campos son opcionales y no se permite cambiar de almacén.
export class UpdateBodegaDto extends PartialType(
  OmitType(CreateBodegaDto, ['almacenId'] as const),
) {}
