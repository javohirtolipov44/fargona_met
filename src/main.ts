import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,      // DTO da yo‘q fieldlarni olib tashlaydi
      transform: true,      // Param va body ni avtomatik typeni o‘zgartiradi
    }),
  );
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
