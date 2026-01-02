import {
  Injectable,
  Logger,
  NotFoundException,
  OnModuleInit,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { MqttService } from '../mqtt/mqtt.service';
import {
  SensorMessageDto,
  DeviceStatusMessageDto,
} from './dto/sensor-data.dto';
import { Device } from '@prisma/client';

/**
 * DevicesService - Service xử lý logic liên quan đến thiết bị ESP32
 *
 * Responsibilities:
 * - Nhận và lưu dữ liệu sensor từ MQTT
 * - Cập nhật trạng thái thiết bị
 * - Cung cấp API để query thông tin device
 */
@Injectable()
export class DevicesService implements OnModuleInit {
  private readonly logger = new Logger(DevicesService.name);

  constructor(
    private prisma: PrismaService,
    private mqttService: MqttService,
  ) {}

  /**
   * Đăng ký MQTT handlers khi module khởi tạo
   */
  onModuleInit() {
    // Handler cho dữ liệu cảm biến
    this.mqttService.registerHandler(
      'garden/+/sensors',
      this.handleSensorData.bind(this),
    );

    // Handler cho trạng thái thiết bị
    this.mqttService.registerHandler(
      'garden/+/status',
      this.handleDeviceStatus.bind(this),
    );

    this.logger.log('✅ Device MQTT handlers registered');
  }

  /**
   * Xử lý dữ liệu cảm biến từ ESP32
   *
   * @param topic - MQTT topic (VD: garden/1/sensors)
   * @param payload - Dữ liệu sensor
   */
  async handleSensorData(
    topic: string,
    payload: SensorMessageDto,
  ): Promise<void> {
    try {
      const gardenId = this.mqttService.extractGardenIdFromTopic(topic);

      if (!gardenId) {
        this.logger.warn(`Invalid topic format: ${topic}`);
        return;
      }

      this.logger.debug(
        `📊 Sensor data from garden ${gardenId}: ` +
          `temp=${payload.sensors.temperature}°C, ` +
          `humidity=${payload.sensors.air_humidity}%, ` +
          `soil=${payload.sensors.soil_moisture}%, ` +
          `dark=${payload.sensors.is_dark}`,
      );

      // Tìm device theo device_id
      const device = await this.prisma.device.findUnique({
        where: { deviceCode: payload.device_id },
      });

      if (!device) {
        // Nếu device chưa tồn tại, tạo mới
        this.logger.log(`Creating new device: ${payload.device_id}`);
        await this.prisma.device.create({
          data: {
            deviceCode: payload.device_id,
            temperature: payload.sensors.temperature,
            airHumidity: payload.sensors.air_humidity,
            soilMoisture: payload.sensors.soil_moisture,
            isDark: payload.sensors.is_dark ?? false,
            isConnected: true,
            lastSeen: new Date(),
          },
        });
      } else {
        // Cập nhật dữ liệu sensor real-time
        await this.prisma.device.update({
          where: { id: device.id },
          data: {
            temperature: payload.sensors.temperature,
            airHumidity: payload.sensors.air_humidity,
            soilMoisture: payload.sensors.soil_moisture,
            isDark: payload.sensors.is_dark ?? device.isDark,
            isConnected: true,
            lastSeen: new Date(),
          },
        });
      }

      // TODO: Emit WebSocket event để real-time update cho mobile app
      // TODO: Kiểm tra ngưỡng cảnh báo và gửi notification
    } catch (error) {
      this.logger.error(
        `Failed to handle sensor data:  ${error.message}`,
        error.stack,
      );
    }
  }

  /**
   * Xử lý cập nhật trạng thái thiết bị từ ESP32
   *
   * @param topic - MQTT topic (VD: garden/1/status)
   * @param payload - Trạng thái thiết bị
   */
  async handleDeviceStatus(
    topic: string,
    payload: DeviceStatusMessageDto,
  ): Promise<void> {
    try {
      this.logger.debug(
        `📡 Device status:  ${payload.device_id} - ` +
          `pump=${payload.pump_status}, led=${payload.led_status}, ` +
          `connected=${payload.is_connected}`,
      );

      // Cập nhật trạng thái thiết bị
      await this.prisma.device.update({
        where: { deviceCode: payload.device_id },
        data: {
          isPumpOn: payload.pump_status,
          isLedOn: payload.led_status,
          isConnected: payload.is_connected,
          lastSeen: new Date(),
        },
      });

      // TODO: Emit WebSocket event
    } catch (error) {
      this.logger.error(
        `Failed to handle device status: ${error.message}`,
        error.stack,
      );
    }
  }

  /**
   * Lấy thông tin device theo ID
   */
  async findById(id: number): Promise<Device> {
    const device = await this.prisma.device.findUnique({
      where: { id },
    });

    if (!device) {
      throw new NotFoundException(`Device with ID ${id} not found`);
    }

    return device;
  }

  /**
   * Lấy thông tin device theo device code (ESP32_xxx)
   */
  async findByDeviceCode(deviceCode: string): Promise<Device> {
    const device = await this.prisma.device.findUnique({
      where: { deviceCode },
    });

    if (!device) {
      throw new NotFoundException(`Device with code ${deviceCode} not found`);
    }

    return device;
  }

  /**
   * Lấy danh sách tất cả devices
   */
  async findAll(): Promise<Device[]> {
    return this.prisma.device.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  /**
   * Tạo device mới (dùng khi setup garden)
   */
  async create(deviceCode: string): Promise<Device> {
    // Kiểm tra device đã tồn tại chưa
    const existing = await this.prisma.device.findUnique({
      where: { deviceCode },
    });

    if (existing) {
      return existing;
    }

    return this.prisma.device.create({
      data: {
        deviceCode,
        isConnected: false,
      },
    });
  }

  /**
   * Kiểm tra device có online không
   * Device được coi là offline nếu không nhận data trong 30 giây
   */
  async checkDeviceOnlineStatus(deviceId: number): Promise<boolean> {
    const device = await this.findById(deviceId);

    if (!device.lastSeen) {
      return false;
    }

    const thirtySecondsAgo = new Date(Date.now() - 30000);
    return device.lastSeen > thirtySecondsAgo;
  }
}
