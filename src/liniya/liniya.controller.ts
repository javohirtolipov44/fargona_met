import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { LiniyaService } from './liniya.service';
import { LiniyaModel } from 'generated/prisma/models';
import { CreateLiniyaDto } from './dto/create-liniya.dto';
import { UpdateLiniyaDto } from './dto/update-liniya.dto';

@Controller('liniya')
export class LiniyaController {
  constructor(private readonly liniyaService: LiniyaService) {}

  @Post()
  create(@Body() data: CreateLiniyaDto): Promise<LiniyaModel> {
    return this.liniyaService.create(data);
  }

  @Get()
  async findAll() {
    return this.liniyaService.findAll({});
  }

  @Get(':id')
  async getLiniyaById(@Param('id') id: string): Promise<LiniyaModel | null> {
    return this.liniyaService.findOne({ id });
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() data: UpdateLiniyaDto) {
    return this.liniyaService.update({
      where: { id },
      data,
    });
  }

  @Delete(':id')
  async delete(@Param('id') id: string): Promise<LiniyaModel | null> {
    return this.liniyaService.delete({ id });
  }
}
