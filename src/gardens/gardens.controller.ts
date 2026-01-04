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
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { CurrentUserData } from '../common/types/auth.types';

@ApiTags('Gardens')
@ApiBearerAuth()
@Controller('gardens')
export class GardensController {
  constructor(private readonly gardensService: GardensService) {}

  // ==========================================
  // CRUD OPERATIONS
  // ==========================================

  @Post()
  @ApiOperation({ summary: 'Create a new garden' })
  @ApiResponse({ status: HttpStatus.CREATED, description: 'Garden created' })
  async create(
    @CurrentUser('id') userId: number,
    @Body() dto: CreateGardenDto,
  ) {
    return this.gardensService.create(userId, dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all gardens for current user' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Return all gardens' })
  async findAll(@CurrentUser('id') userId: number) {
    return this.gardensService.findAllByUser(userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get garden by ID' })
  @ApiParam({ name: 'id', description: 'Garden ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Return garden' })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Garden not found',
  })
  async findById(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser('id') userId: number,
  ) {
    return this.gardensService.findById(id, userId);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update garden' })
  @ApiParam({ name: 'id', description: 'Garden ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Garden updated' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser('id') userId: number,
    @Body() dto: UpdateGardenDto,
  ) {
    return this.gardensService.update(id, userId, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete garden' })
  @ApiParam({ name: 'id', description: 'Garden ID' })
  @ApiResponse({ status: HttpStatus.NO_CONTENT, description: 'Garden deleted' })
  async delete(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser('id') userId: number,
  ) {
    await this.gardensService.delete(id, userId);
  }

  // ==========================================
  // DEVICE CONTROL
  // ==========================================

  @Post(':id/pump/on')
  @ApiOperation({ summary: 'Turn pump ON' })
  @ApiParam({ name: 'id', description: 'Garden ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Command sent' })
  async turnPumpOn(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser('id') userId: number,
    @Body() dto: PumpControlDto,
  ) {
    return this.gardensService.turnPumpOn(id, userId, dto.durationSeconds);
  }

  @Post(':id/pump/off')
  @ApiOperation({ summary: 'Turn pump OFF' })
  @ApiParam({ name: 'id', description: 'Garden ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Command sent' })
  async turnPumpOff(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser('id') userId: number,
  ) {
    return this.gardensService.turnPumpOff(id, userId);
  }

  @Post(':id/led/on')
  @ApiOperation({ summary: 'Turn LED ON' })
  @ApiParam({ name: 'id', description: 'Garden ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Command sent' })
  async turnLedOn(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser('id') userId: number,
  ) {
    return this.gardensService.turnLedOn(id, userId);
  }

  @Post(':id/led/off')
  @ApiOperation({ summary: 'Turn LED OFF' })
  @ApiParam({ name: 'id', description: 'Garden ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Command sent' })
  async turnLedOff(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser('id') userId: number,
  ) {
    return this.gardensService.turnLedOff(id, userId);
  }

  // ==========================================
  // STATUS
  // ==========================================

  @Get(':id/status')
  @ApiOperation({ summary: 'Get garden real-time status' })
  @ApiParam({ name: 'id', description: 'Garden ID' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Return garden status' })
  async getStatus(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser('id') userId: number,
  ) {
    return this.gardensService.getGardenStatus(id, userId);
  }
}
