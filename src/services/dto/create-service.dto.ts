import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsNumber, IsPositive } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateServiceDto {
  @ApiProperty({ example: 'Diseno de logo profesional' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ example: 'Diseno', description: 'Diseno, Desarrollo, Marketing, Redaccion' })
  @IsString()
  @IsNotEmpty()
  category: string;

  @ApiProperty({ example: 'Creacion de logo vectorial en alta resolucion con 3 propuestas.' })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ example: 150 })
  @Type(() => Number)
  @IsNumber()
  @IsPositive()
  price: number;
}
