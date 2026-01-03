import {
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  Min,
  Max,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import type {
  DeviceAction,
  CommandStatus,
} from '../../common/types/mqtt-payload.types';

/**
 * DTO để tạo lệnh điều khiển
 */
export class CreateCommandDto {
  @ApiProperty({
    enum: ['pump_on', 'pump_off', 'led_on', 'led_off'],
    description: 'Action to perform',
    example: 'pump_on',
  })
  @IsEnum(['pump_on', 'pump_off', 'led_on', 'led_off'])
  action: DeviceAction;

  @ApiPropertyOptional({
    description: 'Duration in seconds (for pump_on)',
    example: 60,
    minimum: 1,
    maximum: 3600,
  })
  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(3600) // Tối đa 1 giờ
  durationSeconds?: number;
}

/**
 * Response khi gửi lệnh
 */
export class CommandResponseDto {
  @ApiProperty({ example: 'cmd_abc123' })
  commandId: string;

  @ApiProperty({ example: 'pump_on' })
  action: DeviceAction;

  @ApiProperty({ example: 'pending' })
  status: CommandStatus;

  @ApiProperty({ example: '2026-01-02T10:00:00.000Z' })
  sentAt: string;

  @ApiPropertyOptional({ example: 'Command sent successfully' })
  message?: string;
}

/**
 * Lưu trữ thông tin command đang pending
 */
export interface PendingCommand {
  commandId: string;
  gardenId: number;
  deviceId: number;
  action: DeviceAction;
  status: CommandStatus;
  sentAt: Date;
  parameters?: {
    durationSeconds?: number;
  };
  // Callback khi nhận ACK
  resolve?: (value: any) => void;
  reject?: (reason: any) => void;
  // Timeout handle
  timeoutHandle?: NodeJS.Timeout;
}
