import {
  Controller,
  Get,
  Param,
  Query,
  ParseIntPipe,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { SensorsService } from './sensors.service';

@ApiTags('Sensors')
@Controller('gardens/:gardenId/sensors')
export class SensorsController {
  constructor(private readonly sensorsService: SensorsService) {}

  /**
   * GET /api/gardens/:gardenId/sensors/logs
   * Lấy sensor logs của garden
   */
  @Get('logs')
  @ApiOperation({ summary: 'Get sensor logs for a garden' })
  @ApiParam({ name: 'gardenId', description: 'Garden ID' })
  @ApiQuery({
    name: 'from',
    required: false,
    description: 'Start date (ISO 8601)',
  })
  @ApiQuery({ name: 'to', required: false, description: 'End date (ISO 8601)' })
  @ApiQuery({
    name: 'limit',
    required: false,
    description: 'Max records (default:  500)',
  })
  @ApiResponse({ status: HttpStatus.OK, description: 'Return sensor logs' })
  async getLogs(
    @Param('gardenId', ParseIntPipe) gardenId: number,
    @Query('from') from?: string,
    @Query('to') to?: string,
    @Query('limit') limit?: string,
  ) {
    return this.sensorsService.getLogsByGarden(gardenId, {
      from: from ? new Date(from) : undefined,
      to: to ? new Date(to) : undefined,
      limit: limit ? parseInt(limit, 10) : undefined,
    });
  }

  /**
   * GET /api/gardens/: gardenId/sensors/latest
   * Lấy sensor logs mới nhất
   */
  @Get('latest')
  @ApiOperation({ summary: 'Get latest sensor logs for a garden' })
  @ApiParam({ name: 'gardenId', description: 'Garden ID' })
  @ApiQuery({
    name: 'count',
    required: false,
    description: 'Number of records (default: 10)',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Return latest sensor logs',
  })
  async getLatest(
    @Param('gardenId', ParseIntPipe) gardenId: number,
    @Query('count') count?: string,
  ) {
    return this.sensorsService.getLatestLogs(
      gardenId,
      count ? parseInt(count, 10) : 10,
    );
  }

  /**
   * GET /api/gardens/:gardenId/sensors/statistics
   * Lấy thống kê sensor
   */
  @Get('statistics')
  @ApiOperation({ summary: 'Get sensor statistics for a garden' })
  @ApiParam({ name: 'gardenId', description: 'Garden ID' })
  @ApiQuery({
    name: 'from',
    required: true,
    description: 'Start date (ISO 8601)',
  })
  @ApiQuery({ name: 'to', required: true, description: 'End date (ISO 8601)' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Return sensor statistics',
  })
  async getStatistics(
    @Param('gardenId', ParseIntPipe) gardenId: number,
    @Query('from') from: string,
    @Query('to') to: string,
  ) {
    return this.sensorsService.getStatistics(
      gardenId,
      new Date(from),
      new Date(to),
    );
  }
}
