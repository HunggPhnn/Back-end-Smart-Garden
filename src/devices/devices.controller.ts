import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { DevicesService } from './devices.service';

/**
 * DevicesController - API endpoints cho thiết bị
 *
 * Base path: /api/devices
 */
@ApiTags('Devices') // Nhóm trong Swagger UI
@Controller('devices')
export class DevicesController {
  constructor(private readonly devicesService: DevicesService) {}

  /**
   * GET /api/devices
   * Lấy danh sách tất cả devices
   */
  @Get()
  @ApiOperation({ summary: 'Get all devices' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Return all devices',
  })
  async findAll() {
    return this.devicesService.findAll();
  }

  /**
   * GET /api/devices/:id
   * Lấy thông tin device theo ID
   */
  @Get(':id')
  @ApiOperation({ summary: 'Get device by ID' })
  @ApiParam({ name: 'id', description: 'Device ID', type: Number })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Return device information',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Device not found',
  })
  async findById(@Param('id', ParseIntPipe) id: number) {
    return this.devicesService.findById(id);
  }

  /**
   * GET /api/devices/code/:deviceCode
   * Lấy thông tin device theo device code (ESP32_xxx)
   */
  @Get('code/:deviceCode')
  @ApiOperation({ summary: 'Get device by device code' })
  @ApiParam({
    name: 'deviceCode',
    description: 'Device code (e.g., ESP32_001)',
    type: String,
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Return device information',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Device not found',
  })
  async findByDeviceCode(@Param('deviceCode') deviceCode: string) {
    return this.devicesService.findByDeviceCode(deviceCode);
  }

  /**
   * GET /api/devices/:id/status
   * Kiểm tra trạng thái online/offline của device
   */
  @Get(':id/status')
  @ApiOperation({ summary: 'Check device online status' })
  @ApiParam({ name: 'id', description: 'Device ID', type: Number })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Return device online status',
  })
  async checkStatus(@Param('id', ParseIntPipe) id: number) {
    const device = await this.devicesService.findById(id);
    const isOnline = await this.devicesService.checkDeviceOnlineStatus(id);

    return {
      deviceId: id,
      deviceCode: device.deviceCode,
      isOnline,
      lastSeen: device.lastSeen,
    };
  }
}
