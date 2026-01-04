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
  ApiBearerAuth,
} from '@nestjs/swagger';
import { IrrigationService } from './irrigation.service';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { GardensService } from '../gardens/gardens.service';

@ApiTags('Irrigation')
@ApiBearerAuth()
@Controller('gardens/:gardenId/irrigation')
export class IrrigationController {
  constructor(
    private readonly irrigationService: IrrigationService,
    private readonly gardensService: GardensService,
  ) {}

  /**
   * GET /api/gardens/:gardenId/irrigation/status
   * Lấy trạng thái tưới hiện tại
   */
  @Get('status')
  @ApiOperation({ summary: 'Get current irrigation status' })
  @ApiParam({ name: 'gardenId', description: 'Garden ID' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Return irrigation status',
  })
  async getStatus(
    @Param('gardenId', ParseIntPipe) gardenId: number,
    @CurrentUser('id') userId: number,
  ) {
    await this.gardensService.findById(gardenId, userId);
    return this.irrigationService.getCurrentStatus(gardenId);
  }

  /**
   * GET /api/gardens/:gardenId/irrigation/logs
   * Lấy lịch sử tưới
   */
  @Get('logs')
  @ApiOperation({ summary: 'Get irrigation logs for a garden' })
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
    description: 'Max records (default: 100)',
  })
  @ApiResponse({ status: HttpStatus.OK, description: 'Return irrigation logs' })
  async getLogs(
    @Param('gardenId', ParseIntPipe) gardenId: number,
    @CurrentUser('id') userId: number,
    @Query('from') from?: string,
    @Query('to') to?: string,
    @Query('limit') limit?: string,
  ) {
    await this.gardensService.findById(gardenId, userId);

    return this.irrigationService.getLogsByGarden(gardenId, {
      from: from ? new Date(from) : undefined,
      to: to ? new Date(to) : undefined,
      limit: limit ? parseInt(limit, 10) : undefined,
    });
  }

  /**
   * GET /api/gardens/:gardenId/irrigation/statistics
   * Lấy thống kê tưới
   */
  @Get('statistics')
  @ApiOperation({ summary: 'Get irrigation statistics' })
  @ApiParam({ name: 'gardenId', description: 'Garden ID' })
  @ApiQuery({
    name: 'from',
    required: true,
    description: 'Start date (ISO 8601)',
  })
  @ApiQuery({ name: 'to', required: true, description: 'End date (ISO 8601)' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Return irrigation statistics',
  })
  async getStatistics(
    @Param('gardenId', ParseIntPipe) gardenId: number,
    @CurrentUser('id') userId: number,
    @Query('from') from: string,
    @Query('to') to: string,
  ) {
    await this.gardensService.findById(gardenId, userId);

    return this.irrigationService.getStatistics(
      gardenId,
      new Date(from),
      new Date(to),
    );
  }
}
