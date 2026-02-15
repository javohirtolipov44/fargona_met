import { Module } from '@nestjs/common';
import { LiniyaService } from './liniya.service';
import { LiniyaController } from './liniya.controller';
import { PrismaService } from 'src/prisma.service';

@Module({
  controllers: [LiniyaController],
  providers: [LiniyaService, PrismaService],
})
export class LiniyaModule {}
