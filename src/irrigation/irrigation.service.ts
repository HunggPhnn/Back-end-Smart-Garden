import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { IrrigationLog, IrrigationMode } from '@prisma/client';

@Injectable()
export class IrrigationService {
  private readonly logger = new Logger(IrrigationService.name);

  constructor(private prisma: PrismaService) {}

  /**
   * Tạo irrigation log khi bắt đầu tưới
   */
  async startIrrigation(
    gardenId: number,
    mode: IrrigationMode,
    note?: string,
  ): Promise<IrrigationLog> {
    // Cập nhật trạng thái irrigation
    await this.prisma.irrigation.upsert({
      where: { gardenId },
      create: {
        gardenId,
        isActive: true,
        startTime: new Date(),
        mode,
      },
      update: {
        isActive: true,
        startTime: new Date(),
        mode,
      },
    });

    // Tạo log
    const log = await this.prisma.irrigationLog.create({
      data: {
        gardenId,
        mode,
        status: 'started',
        note,
      },
    });

    this.logger.log(`💧 Irrigation started for garden ${gardenId} (${mode})`);

    return log;
  }

  /**
   * Kết thúc irrigation
   */
  async endIrrigation(
    gardenId: number,
    status: 'completed' | 'failed' = 'completed',
    note?: string,
  ): Promise<void> {
    // Lấy irrigation record
    const irrigation = await this.prisma.irrigation.findUnique({
      where: { gardenId },
    });

    if (!irrigation || !irrigation.isActive) {
      return;
    }

    // Tính duration
    const duration = irrigation.startTime
      ? Math.round((Date.now() - irrigation.startTime.getTime()) / 1000)
      : null;

    // Cập nhật trạng thái
    await this.prisma.irrigation.update({
      where: { gardenId },
      data: {
        isActive: false,
        startTime: null,
        mode: null,
      },
    });

    // Cập nhật log cuối cùng
    const lastLog = await this.prisma.irrigationLog.findFirst({
      where: { gardenId, status: 'started' },
      orderBy: { startTime: 'desc' },
    });

    if (lastLog) {
      await this.prisma.irrigationLog.update({
        where: { id: lastLog.id },
        data: {
          endTime: new Date(),
          duration,
          status,
          note: note || lastLog.note,
        },
      });
    }

    this.logger.log(
      `💧 Irrigation ended for garden ${gardenId} (${status}, ${duration}s)`,
    );
  }

  /**
   * Lấy lịch sử tưới của garden
   */
  async getLogsByGarden(
    gardenId: number,
    options?: {
      from?: Date;
      to?: Date;
      limit?: number;
    },
  ): Promise<IrrigationLog[]> {
    const { from, to, limit = 100 } = options || {};

    return this.prisma.irrigationLog.findMany({
      where: {
        gardenId,
        startTime: {
          ...(from && { gte: from }),
          ...(to && { lte: to }),
        },
      },
      orderBy: { startTime: 'desc' },
      take: limit,
    });
  }

  /**
   * Lấy trạng thái tưới hiện tại
   */
  async getCurrentStatus(gardenId: number) {
    return this.prisma.irrigation.findUnique({
      where: { gardenId },
    });
  }

  /**
   * Lấy thống kê tưới
   */
  async getStatistics(
    gardenId: number,
    from: Date,
    to: Date,
  ): Promise<{
    totalIrrigations: number;
    totalDuration: number;
    avgDuration: number;
    byMode: { mode: string; count: number }[];
  }> {
    const logs = await this.prisma.irrigationLog.findMany({
      where: {
        gardenId,
        startTime: { gte: from, lte: to },
        status: 'completed',
      },
    });

    const totalIrrigations = logs.length;
    const totalDuration = logs.reduce(
      (sum, log) => sum + (log.duration || 0),
      0,
    );
    const avgDuration =
      totalIrrigations > 0 ? totalDuration / totalIrrigations : 0;

    // Group by mode
    const modeCount = logs.reduce(
      (acc, log) => {
        acc[log.mode] = (acc[log.mode] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>,
    );

    const byMode = Object.entries(modeCount).map(([mode, count]) => ({
      mode,
      count,
    }));

    return {
      totalIrrigations,
      totalDuration,
      avgDuration: Math.round(avgDuration),
      byMode,
    };
  }
}
