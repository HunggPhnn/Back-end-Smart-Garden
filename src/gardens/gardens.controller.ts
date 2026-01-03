import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  ParseIntPipe,
  HttpStatus,
  HttpCode,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { GardensService } from './gardens.service';
import { CreateGardenDto } from './dto/create-garden.dto';
import { UpdateGardenDto } from './dto/update-garden.dto';
import { PumpControlDto } from './dto/control-device.dto';

// Tạm thời hardcode userId (Phase 5 sẽ lấy từ JWT)
const TEMP_USER_ID = 1;

@ApiTags('Gardens')
@Controller('gardens')
// @ApiBearerAuth() // Uncomment khi có auth
export class GardensController {
  constructor(private readonly gardensService: GardensService) {}

  // ==========================================
  // CRUD OPERATIONS
  // ==========================================

  /**
   * POST /api/gardens
   * Tạo garden mới
   */
  @Post()
  @ApiOperation({ summary: 'Create a new garden' })
  @ApiResponse({ status: HttpStatus.CREATED, description: 'Garden created' })
  @ApiResponse({
    status: HttpStatus.CONFLICT,
    description: 'Device already assigned',
  })
  async create(@Body() dto: CreateGardenDto) {
    return this.gardensService.create(TEMP_USER_ID, dto);
  }

  /**
   * GET /api/gardens
   * Lấy tất cả gardens của user
   */
  @Get()
  @ApiOperation({ summary: 'Get all gardens for current user' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Return all gardens' })
  async findAll() {
    return this.gardensService.findAllByUser(TEMP_USER_ID);
  }

  /**
   * GET /api/gardens/:id
   * Lấy garden theo ID
   */
  @Get(': id')
  @ApiOperation({ summary: 'Get garden by ID' })
  @ApiParam({ name: 'id', description: 'Garden ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Return garden' })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Garden not found',
  })
  async findById(@Param('id', ParseIntPipe) id: number) {
    return this.gardensService.findById(id, TEMP_USER_ID);
  }

  /**
   * PUT /api/gardens/:id
   * Cập nhật garden
   */
  @Put(':id')
  @ApiOperation({ summary: 'Update garden' })
  @ApiParam({ name: 'id', description: 'Garden ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Garden updated' })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Garden not found',
  })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateGardenDto,
  ) {
    return this.gardensService.update(id, TEMP_USER_ID, dto);
  }

  /**
   * DELETE /api/gardens/:id
   * Xóa garden
   */
  @Delete(': id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete garden' })
  @ApiParam({ name: 'id', description: 'Garden ID' })
  @ApiResponse({ status: HttpStatus.NO_CONTENT, description: 'Garden deleted' })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Garden not found',
  })
  async delete(@Param('id', ParseIntPipe) id: number) {
    await this.gardensService.delete(id, TEMP_USER_ID);
  }

  // ==========================================
  // DEVICE CONTROL
  // ==========================================

  /**
   * POST /api/gardens/:id/pump/on
   * Bật máy bơm
   */
  @Post(': id/pump/on')
  @ApiOperation({ summary: 'Turn pump ON' })
  @ApiParam({ name: 'id', description: 'Garden ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Command sent' })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Device offline or not assigned',
  })
  @ApiResponse({
    status: HttpStatus.CONFLICT,
    description: 'Pump already running',
  })
  async turnPumpOn(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: PumpControlDto,
  ) {
    return this.gardensService.turnPumpOn(
      id,
      TEMP_USER_ID,
      dto.durationSeconds,
    );
  }

  /**
   * POST /api/gardens/:id/pump/off
   * Tắt máy bơm
   */
  @Post(':id/pump/off')
  @ApiOperation({ summary: 'Turn pump OFF' })
  @ApiParam({ name: 'id', description: 'Garden ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Command sent' })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Device offline or not assigned',
  })
  async turnPumpOff(@Param('id', ParseIntPipe) id: number) {
    return this.gardensService.turnPumpOff(id, TEMP_USER_ID);
  }

  /**
   * POST /api/gardens/:id/led/on
   * Bật đèn LED
   */
  @Post(':id/led/on')
  @ApiOperation({ summary: 'Turn LED ON' })
  @ApiParam({ name: 'id', description: 'Garden ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Command sent' })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Device offline or not assigned',
  })
  @ApiResponse({ status: HttpStatus.CONFLICT, description: 'LED already on' })
  async turnLedOn(@Param('id', ParseIntPipe) id: number) {
    return this.gardensService.turnLedOn(id, TEMP_USER_ID);
  }

  /**
   * POST /api/gardens/:id/led/off
   * Tắt đèn LED
   */
  @Post(':id/led/off')
  @ApiOperation({ summary: 'Turn LED OFF' })
  @ApiParam({ name: 'id', description: 'Garden ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Command sent' })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Device offline or not assigned',
  })
  async turnLedOff(@Param('id', ParseIntPipe) id: number) {
    return this.gardensService.turnLedOff(id, TEMP_USER_ID);
  }

  // ==========================================
  // STATUS
  // ==========================================

  /**
   * GET /api/gardens/:id/status
   * Lấy trạng thái real-time của garden
   */
  @Get(':id/status')
  @ApiOperation({ summary: 'Get garden real-time status' })
  @ApiParam({ name: 'id', description: 'Garden ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Return garden status' })
  async getStatus(@Param('id', ParseIntPipe) id: number) {
    return this.gardensService.getGardenStatus(id, TEMP_USER_ID);
  }
}
