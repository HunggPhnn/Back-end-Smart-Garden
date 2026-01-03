import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MqttModule } from './mqtt/mqtt.module';
import { DevicesModule } from './devices/devices.module';
import { PrismaModule } from './prisma/prisma.module';
import { CommandsModule } from './commands/commands.module';
import { GatewayModule } from './gateway/gateway.module';
import { GardensModule } from './gardens/gardens.module';
import { PlantsService } from './plants/plants.service';
import { PlantsModule } from './plants/plants.module';
import { SensorsService } from './sensors/sensors.service';
import { SensorsController } from './sensors/sensors.controller';
import { SensorsModule } from './sensors/sensors.module';
import { IrrigationService } from './irrigation/irrigation.service';
import { IrrigationController } from './irrigation/irrigation.controller';
import { IrrigationModule } from './irrigation/irrigation.module';
import { AutomationService } from './automation/automation.service';
import { AutomationModule } from './automation/automation.module';
import { SchedulerModule } from './scheduler/scheduler.module';
import mqttConfig from './config/mqtt.config';
import databaseConfig from './config/database.config';

@Module({
  imports: [
    // Load config đầu tiên
    ConfigModule.forRoot({
      isGlobal: true,
      load: [mqttConfig, databaseConfig],
    }),
    PrismaModule,
    MqttModule,
    DevicesModule,
    CommandsModule,
    GatewayModule,
    GardensModule,
    PlantsModule,
    SensorsModule,
    IrrigationModule,
    AutomationModule,
    SchedulerModule,
  ],
  controllers: [AppController, SensorsController, IrrigationController],
  providers: [AppService, PlantsService, SensorsService, IrrigationService, AutomationService],
})
export class AppModule {}
