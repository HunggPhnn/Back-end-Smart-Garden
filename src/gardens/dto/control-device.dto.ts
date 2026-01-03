import { IsNumber, IsOptional, Min, Max } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

/**
 * DTO cho API bật pump với thời gian
 */
export class PumpControlDto {
  @ApiPropertyOptional({
    description: 'Duration in seconds',
    example: 60,
    minimum: 1,
    maximum: 3600,
    default: 60,
  })
  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(3600)
  durationSeconds?: number = 60;
}
