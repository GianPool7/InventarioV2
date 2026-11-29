import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
} from 'class-validator';

export class CreateUbicacionDto {
  @ApiProperty({
    description: 'Id de la bodega donde está la ubicación',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @IsUUID()
  @IsNotEmpty()
  bodegaId: string;

  @ApiPropertyOptional({ example: 'A', maxLength: 10 })
  @IsOptional()
  @IsString()
  @MaxLength(10)
  rack?: string;

  @ApiPropertyOptional({ example: '1', maxLength: 10 })
  @IsOptional()
  @IsString()
  @MaxLength(10)
  nivel?: string;

  @ApiPropertyOptional({ example: '01', maxLength: 10 })
  @IsOptional()
  @IsString()
  @MaxLength(10)
  posicion?: string;

  @ApiPropertyOptional({ default: true })
  @IsOptional()
  @IsBoolean()
  activo?: boolean;
}
