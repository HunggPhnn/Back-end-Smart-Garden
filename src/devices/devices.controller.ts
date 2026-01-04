import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { DevicesService } from './devices.service';
import { Roles } from '../common/decorators/roles.decorator';

@ApiTags('Devices')
@ApiBearerAuth()
@Controller('devices')
export class DevicesController {
  constructor(private readonly devicesService: DevicesService) {}

  /**
   * GET /api/devices
   * Lấy danh sách tất cả devices (Admin only)
   */
  @Get()
  @Roles('admin')
  @ApiOperation({ summary: 'Get all devices (Admin only)' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Return all devices' })
  @ApiResponse({ status: HttpStatus.FORBIDDEN, description: 'Admin only' })
  async findAll() {
    return this.devicesService.findAll();
  }

  /**
   * GET /api/devices/:id
   * Lấy thông tin device theo ID (Admin only)
   */
  @Get(':id')
  @Roles('admin')
  @ApiOperation({ summary: 'Get device by ID (Admin only)' })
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
   * Lấy thông tin device theo device code (Admin only)
   */
  @Get('code/:deviceCode')
  @Roles('admin')
  @ApiOperation({ summary: 'Get device by device code (Admin only)' })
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
   * Kiểm tra trạng thái online/offline của device (Admin only)
   */
  @Get(':id/status')
  @Roles('admin')
  @ApiOperation({ summary: 'Check device online status (Admin only)' })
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
