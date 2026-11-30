import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';
import {
  CrearAlmacen,
  LONGITUD_CODIGO,
  LONGITUD_NOMBRE_ALMACEN,
  LONGITUD_TEXTO,
} from '@almacen/domain';

export class CreateAlmacenDto implements CrearAlmacen {
  @ApiProperty({ example: 'ALM01', maxLength: LONGITUD_CODIGO })
  @IsString()
  @IsNotEmpty()
  @MaxLength(LONGITUD_CODIGO)
  codigo: string;

  @ApiProperty({ example: 'Almacén Central', maxLength: LONGITUD_NOMBRE_ALMACEN })
  @IsString()
  @IsNotEmpty()
  @MaxLength(LONGITUD_NOMBRE_ALMACEN)
  nombre: string;

  @ApiPropertyOptional({
    example: 'Almacén principal de la empresa',
    maxLength: LONGITUD_TEXTO,
  })
  @IsOptional()
  @IsString()
  @MaxLength(LONGITUD_TEXTO)
  descripcion?: string;

  @ApiPropertyOptional({ example: 'Av. Principal 123', maxLength: LONGITUD_TEXTO })
  @IsOptional()
  @IsString()
  @MaxLength(LONGITUD_TEXTO)
  direccion?: string;

  @ApiPropertyOptional({ default: true })
  @IsOptional()
  @IsBoolean()
  activo?: boolean;
}
