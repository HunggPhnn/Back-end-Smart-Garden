import {
  IsString,
  IsOptional,
  IsNumber,
  IsEnum,
  MinLength,
  MaxLength,
  Min,
  Max,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IrrigationMode } from '@prisma/client';

export class CreateGardenDto {
  @ApiProperty({
    description: 'Garden name',
    example: 'Vườn rau sân thượng',
    minLength: 2,
    maxLength: 100,
  })
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  gardenName: string;

  @ApiPropertyOptional({
    description: 'Garden description',
    example: 'Vườn rau organic trên sân thượng tầng 5',
  })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  description?: string;

  @ApiPropertyOptional({
    description: 'Device code of ESP32',
    example: 'ESP32_001',
  })
  @IsOptional()
  @IsString()
  deviceCode?: string;

  @ApiPropertyOptional({
    description: 'Plant type ID',
    example: 1,
  })
  @IsOptional()
  @IsNumber()
  plantId?: number;

  @ApiPropertyOptional({
    enum: IrrigationMode,
    default: 'manual',
    description: 'Irrigation mode',
  })
  @IsOptional()
  @IsEnum(IrrigationMode)
  irrigationMode?: IrrigationMode;
}
