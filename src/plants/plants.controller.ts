import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  ParseIntPipe,
  HttpStatus,
  HttpCode,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { PlantsService } from './plants.service';
import { CreatePlantDto } from './dto/create-plant.dto';
import { UpdatePlantDto } from './dto/update-plant.dto';

// Tạm thời hardcode admin ID (Phase 5 sẽ lấy từ JWT)
const TEMP_ADMIN_ID = 2;

@ApiTags('Plants')
@Controller('plants')
export class PlantsController {
  constructor(private readonly plantsService: PlantsService) {}

  /**
   * POST /api/plants
   * Tạo plant mới (Admin only)
   */
  @Post()
  @ApiOperation({ summary: 'Create a new plant (Admin only)' })
  @ApiResponse({ status: HttpStatus.CREATED, description: 'Plant created' })
  @ApiResponse({
    status: HttpStatus.CONFLICT,
    description: 'Plant name already exists',
  })
  async create(@Body() dto: CreatePlantDto) {
    return this.plantsService.create(dto, TEMP_ADMIN_ID);
  }

  /**
   * GET /api/plants
   * Lấy tất cả plants
   */
  @Get()
  @ApiOperation({ summary: 'Get all plants' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Return all plants' })
  async findAll() {
    return this.plantsService.findAll();
  }

  /**
   * GET /api/plants/search? q=keyword
   * Tìm kiếm plants
   */
  @Get('search')
  @ApiOperation({ summary: 'Search plants by name or description' })
  @ApiQuery({ name: 'q', description: 'Search query', required: true })
  @ApiResponse({ status: HttpStatus.OK, description: 'Return matching plants' })
  async search(@Query('q') query: string) {
    return this.plantsService.search(query || '');
  }

  /**
   * GET /api/plants/:id
   * Lấy plant theo ID
   */
  @Get(':id')
  @ApiOperation({ summary: 'Get plant by ID' })
  @ApiParam({ name: 'id', description: 'Plant ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Return plant' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Plant not found' })
  async findById(@Param('id', ParseIntPipe) id: number) {
    return this.plantsService.findById(id);
  }

  /**
   * PUT /api/plants/: id
   * Cập nhật plant (Admin only)
   */
  @Put(':id')
  @ApiOperation({ summary: 'Update plant (Admin only)' })
  @ApiParam({ name: 'id', description: 'Plant ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Plant updated' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Plant not found' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePlantDto,
  ) {
    return this.plantsService.update(id, dto);
  }

  /**
   * DELETE /api/plants/:id
   * Xóa plant (Admin only)
   */
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete plant (Admin only)' })
  @ApiParam({ name: 'id', description: 'Plant ID' })
  @ApiResponse({ status: HttpStatus.NO_CONTENT, description: 'Plant deleted' })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Plant not found' })
  @ApiResponse({ status: HttpStatus.CONFLICT, description: 'Plant is in use' })
  async delete(@Param('id', ParseIntPipe) id: number) {
    await this.plantsService.delete(id);
  }
}
