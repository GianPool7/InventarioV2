import { PartialType } from '@nestjs/swagger';
import { CreateAlmacenDto } from './create-almacen.dto';

// Al editar, todos los campos son opcionales y conservan sus reglas.
export class UpdateAlmacenDto extends PartialType(CreateAlmacenDto) {}
