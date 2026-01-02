import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MqttModule } from './mqtt/mqtt.module';
import { DevicesModule } from './devices/devices.module';
import { PrismaModule } from './prisma/prisma.module';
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
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
