import { PartialType } from '@nestjs/swagger';
import { CreateGardenDto } from './create-garden.dto';
import { IsBoolean, IsNumber, IsOptional, Min, Max } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateGardenDto extends PartialType(CreateGardenDto) {
  @ApiPropertyOptional({
    description: 'Auto irrigation threshold (%)',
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
  @Max(168) // 1 tuần
  periodicIntervalHours?: number;

  @ApiPropertyOptional({
    description: 'Auto LED mode (turn on when dark)',
    example: false,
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
