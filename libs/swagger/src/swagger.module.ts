import { INestApplication, Logger, Module } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

import { ISwaggerConfigOptions } from './interfaces';

@Module({})
export class SwaggerSetupModule {
  private static readonly logger = new Logger(SwaggerSetupModule.name);

  static setup(app: INestApplication, options?: ISwaggerConfigOptions): void {
    const {
      title = 'Booking System API',
      description = 'API documentation for the Booking System',
      version = '1.0',
      path = 'docs',
      auth = true,
    } = options || {};

    const config = new DocumentBuilder()
      .setTitle(title)
      .setDescription(description)
      .setVersion(version);

    if (auth) {
      config.addBearerAuth();
    }

    const document = SwaggerModule.createDocument(app, config.build());

    SwaggerModule.setup(path, app, document, {
      swaggerOptions: {
        persistAuthorization: true,
        tagsSorter: 'alpha',
        operationsSorter: 'alpha',
      },
    });

    this.logger.log(
      `📘 Swagger Docs ready at: http://localhost:${process.env.PORT || 3000}/${path}`,
    );
  }
}
