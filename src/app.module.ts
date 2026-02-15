import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaService } from './prisma.service';
import { LiniyaModule } from './liniya/liniya.module';

@Module({
  imports: [
    ConfigModule.forRoot(),
    LiniyaModule,
  ],
  controllers: [],
  providers: [
    PrismaService,
  ],
})
export class AppModule {}