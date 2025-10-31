import { Controller, Get, HttpCode, Inject, Logger } from '@nestjs/common';
import { ClientKafka } from '@nestjs/microservices';

import { DataSource } from 'typeorm';

@Controller('health')
export class HealthController {
  private readonly logger = new Logger(HealthController.name);

  constructor(
    private readonly dataSource: DataSource,
    @Inject('KAFKA_CLIENT') private readonly kafka: ClientKafka,
  ) {}

  @Get('live')
  @HttpCode(200)
  liveness() {
    return { status: 'ok' };
  }

  @Get()
  async readiness() {
    const details: Record<string, { status: 'up' | 'down'; error?: string }> =
      {};

    try {
      await this.dataSource.query('SELECT 1');

      details.database = { status: 'up' };
    } catch (e: any) {
      details.database = { status: 'down', error: e?.message };
    }

    try {
      await this.withTimeout(this.kafka.connect(), 2000);

      details.kafka = { status: 'up' };
    } catch (e: any) {
      details.kafka = { status: 'down', error: e?.message };
    }

    const isUp = Object.values(details).every((d) => d.status === 'up');

    return { status: isUp ? 'ok' : 'error', details };
  }

  private withTimeout<T>(p: Promise<T>, ms: number): Promise<T> {
    return new Promise<T>((resolve, reject) => {
      const t = setTimeout(() => reject(new Error('timeout')), ms);

      p.then((v) => {
        clearTimeout(t);

        resolve(v);
      }).catch((e) => {
        clearTimeout(t);

        reject(e);
      });
    });
  }
}
