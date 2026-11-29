import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { 
    IsBoolean,
    IsNotEmpty,
    IsOptional,
    IsString,
    MaxLength
} from 'class-validator';

export class CreateAlmacenDto{
    @ApiProperty({example:'Alm01',maxLength:10})
    @IsString()
    @IsNotEmpty()
    @MaxLength(10)
    codigo: string;

    @ApiProperty({example:'Almacen Central', maxLength:10})
    @IsString()
    @IsNotEmpty()
    @MaxLength(120)
    nombre: string;

    @ApiPropertyOptional({example:'Almacen principal de la empresa'})
    @IsOptional()
    @IsString()
    @MaxLength(255)
    descripcion?: string;

    @ApiPropertyOptional({example: 'Av. Principal 123'})
    @IsOptional()
    @IsString()
    @MaxLength(255)
    direccion?:string;

    @ApiPropertyOptional({default: true})
    @IsOptional()
    @IsBoolean()
    activo?: boolean;
}