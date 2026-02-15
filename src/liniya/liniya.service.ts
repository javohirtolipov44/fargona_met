import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { log } from 'console';
import { Liniya, Prisma } from 'generated/prisma/client';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class LiniyaService {
  constructor(
    private readonly prisma: PrismaService,
  ){}

  async create(data: Prisma.LiniyaCreateInput): Promise<Liniya> {
    // log(data)
    const liniya = await this.prisma.liniya.findUnique({
      where: {
        name: data.name,
      },
    })
    if (liniya) throw new ConflictException(`${data.name} Liniya mavjud!`);
    return await this.prisma.liniya.create({ data });
  }

  async findAll(params: {
    skip?: number;
    take?: number;
    cursor?: Prisma.LiniyaWhereUniqueInput;
    where?: Prisma.LiniyaWhereInput;
    orderBy?: Prisma.LiniyaOrderByWithRelationInput;
  }): Promise<Liniya[]> {
    const { skip, take, cursor, where, orderBy } = params;
    return this.prisma.liniya.findMany({
      skip,
      take,
      cursor,
      where,
      orderBy,
    });
  }

  async findOne(
    postWhereUniqueInput: Prisma.LiniyaWhereUniqueInput,
  ): Promise<Liniya | null> {
    return this.prisma.liniya.findUnique({
      where: postWhereUniqueInput,
    });
  }

  async update(params: {
    where: Prisma.LiniyaWhereUniqueInput;
    data: Prisma.LiniyaUpdateInput;
  }): Promise<Liniya> {
    const { data, where } = params;
    const liniya = await this.prisma.liniya.findUnique({
      where,
    });
    if (!liniya) throw new NotFoundException(`Bunday liniya mavjud emas!`);
    return this.prisma.liniya.update({
      data,
      where,
    });
  }

  async delete(where: Prisma.LiniyaWhereUniqueInput): Promise<Liniya> {
    const liniya = await this.prisma.liniya.findUnique({
      where,
    });
    if (!liniya) throw new NotFoundException(`Bunday liniya mavjud emas!`);
    return this.prisma.liniya.delete({
      where,
    });
  }
}
