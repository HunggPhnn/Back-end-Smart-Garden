import { Module } from '@nestjs/common';
import { DevicesController } from './devices.controller';
import { DevicesService } from './devices.service';
import { PrismaModule } from '../prisma/prisma.module';

/**
 * DevicesModule - Module quản lý thiết bị ESP32
 */
@Module({
  imports: [PrismaModule],
  controllers: [DevicesController],
  providers: [DevicesService],
  exports: [DevicesService], // Export để module khác (Gardens, Irrigation) sử dụng
})
export class DevicesModule {}
