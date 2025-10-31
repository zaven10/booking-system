import { Module } from '@nestjs/common';
import { KafkaModule } from '@app/kafka';

import { HealthController } from './health.controller';

@Module({
  imports: [KafkaModule],
  controllers: [HealthController],
})
export class HealthModule {}
