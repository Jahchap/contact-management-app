import { NestFactory, Reflector } from '@nestjs/core';
import { ValidationPipe, ClassSerializerInterceptor } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { existsSync, mkdirSync } from 'fs';
import * as path from 'path';
import * as express from 'express';
import { AppModule } from './app.module';
import { ResponseInterceptor } from './common/interceptors/response.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      //forbidNonWhitelisted: true,
    }),
  );
  app.useGlobalInterceptors(new ResponseInterceptor());
  // app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)));
  
  // Upload directory
  const UPLOAD_DIR = process.env.UPLOAD_DIR || 'uploads'
  const uploadDir = path.join(process.cwd(), UPLOAD_DIR);
  if (!existsSync(uploadDir)) { 
    mkdirSync(uploadDir);
  }
  
  // Serve uploaded files
  app.use(`/${UPLOAD_DIR}`, express.static(uploadDir));
  app.enableCors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173', credentials: true });

  // Swagger Documentation
  const options = new DocumentBuilder()
    .setTitle('Contact Management App')
    .setDescription(
      'This is the REST API Documentation for the Content Management App',
    )
    .setVersion('1.0')
    .build();
  const document = SwaggerModule.createDocument(app, options);
  SwaggerModule.setup('api-doc', app, document);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
