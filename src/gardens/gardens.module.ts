import { Module, forwardRef } from '@nestjs/common';
import { GardensController } from './gardens.controller';
import { GardensService } from './gardens.service';
import { CommandsModule } from '../commands/commands.module';
import { DevicesModule } from '../devices/devices.module';
import { GatewayModule } from '../gateway/gateway.module';

@Module({
  imports: [
    CommandsModule,
    DevicesModule,
    forwardRef(() => GatewayModule), // forwardRef để tránh circular dependency
  ],
  controllers: [GardensController],
  providers: [GardensService],
  exports: [GardensService],
})
export class GardensModule {}
