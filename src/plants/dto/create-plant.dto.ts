import {
  IsString,
  IsOptional,
  IsNumber,
  MinLength,
  MaxLength,
  Min,
  Max,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreatePlantDto {
  @ApiProperty({
    description: 'Plant name',
    example: 'Cà chua',
    minLength: 2,
    maxLength: 100,
  })
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  name: string;

  @ApiPropertyOptional({
    description: 'Plant description',
    example: 'Cây cà chua thích hợp trồng trong điều kiện ấm áp',
  })
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  description?: string;

  @ApiPropertyOptional({
    description: 'Minimum temperature (°C)',
    example: 18,
    default: 15,
  })
  @IsOptional()
  @IsNumber()
  @Min(-10)
  @Max(50)
  minTemperature?: number;

  @ApiPropertyOptional({
    description: 'Maximum temperature (°C)',
    example: 32,
    default: 35,
  })
  @IsOptional()
  @IsNumber()
  @Min(-10)
  @Max(50)
  maxTemperature?: number;

  @ApiPropertyOptional({
    description: 'Minimum air humidity (%)',
    example: 50,
    default: 40,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  minAirHumidity?: number;

  @ApiPropertyOptional({
    description: 'Maximum air humidity (%)',
    example: 80,
    default: 80,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  maxAirHumidity?: number;

  @ApiPropertyOptional({
    description: 'Minimum soil moisture (%)',
    example: 40,
    default: 30,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  minSoilMoisture?: number;

  @ApiPropertyOptional({
    description: 'Maximum soil moisture (%)',
    example: 70,
    default: 70,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  maxSoilMoisture?: number;
}
