import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const url = config.get<string>('DATABASE_URL');
        const host = config.get<string>('DB_HOST') ?? 'postgres';
        const port = Number(config.get<string>('DB_PORT') ?? 5432);
        const username = config.get<string>('DB_USER') ?? 'nest';
        const password = config.get<string>('DB_PASSWORD') ?? 'nest';
        const database = config.get<string>('DB_NAME') ?? 'bookings';
        return {
          type: 'postgres',
          ...(url ? { url } : { host, port, username, password, database }),
          autoLoadEntities: true,
          synchronize: true,
          logging: config.get<string>('NODE_ENV') !== 'production',
        };
      },
    }),
  ],
})
export class DatabaseModule {}
