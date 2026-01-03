import { PartialType } from '@nestjs/swagger';
import { CreateGardenDto } from './create-garden.dto';
import {
  IsBoolean,
  IsNumber,
  IsOptional,
  IsEnum,
  Min,
  Max,
} from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IrrigationMode } from '@prisma/client';

export class UpdateGardenDto extends PartialType(CreateGardenDto) {
  @ApiPropertyOptional({
    enum: IrrigationMode,
    description: 'Irrigation mode',
    example: 'auto',
  })
  @IsOptional()
  @IsEnum(IrrigationMode)
  irrigationMode?: IrrigationMode;

  @ApiPropertyOptional({
    description:
      'Auto irrigation threshold (%) - triggers when soil moisture drops below',
    example: 30,
    minimum: 0,
    maximum: 100,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  autoIrrigationThreshold?: number;

  @ApiPropertyOptional({
    description: 'Auto irrigation duration (seconds)',
    example: 60,
    minimum: 10,
    maximum: 600,
  })
  @IsOptional()
  @IsNumber()
  @Min(10)
  @Max(600)
  autoIrrigationDuration?: number;

  @ApiPropertyOptional({
    description: 'Periodic irrigation interval (hours)',
    example: 24,
    minimum: 1,
    maximum: 168,
  })
  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(168)
  periodicIntervalHours?: number;

  @ApiPropertyOptional({
    description: 'Auto LED mode - turn on LED when dark',
    example: true,
  })
  @IsOptional()
  @IsBoolean()
  ledAutoMode?: boolean;

  @ApiPropertyOptional({
    description: 'Alert min temperature (°C)',
    example: 15,
  })
  @IsOptional()
  @IsNumber()
  alertMinTemperature?: number;

  @ApiPropertyOptional({
    description: 'Alert max temperature (°C)',
    example: 35,
  })
  @IsOptional()
  @IsNumber()
  alertMaxTemperature?: number;

  @ApiPropertyOptional({
    description: 'Alert min soil moisture (%)',
    example: 20,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  alertMinSoilMoisture?: number;
}
