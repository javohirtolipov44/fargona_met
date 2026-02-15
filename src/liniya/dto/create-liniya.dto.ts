import { IsString, IsNotEmpty, MaxLength } from 'class-validator';

export class CreateLiniyaDto {
  @IsString({ message: 'Liniya nomi matn bo‘lishi kerak' })
  @IsNotEmpty({ message: 'Liniya nomi bo‘sh bo‘lishi mumkin emas' })
  @MaxLength(250, { message: 'Liniya nomi maksimal 250 ta belgidan oshmasligi kerak' })
  name: string;

  @IsString({ message: 'Kuchlanish matn bo‘lishi kerak' })
  @IsNotEmpty({ message: 'Kuchlanish bo‘sh bo‘lishi mumkin emas' })
  @MaxLength(250, { message: 'Kuchlanish maksimal 250 ta belgidan oshmasligi kerak' })
  voltage: string;

  @IsString({ message: 'Boshlanishi matn bo‘lishi kerak' })
  @IsNotEmpty({ message: 'Boshlanishi bo‘sh bo‘lishi mumkin emas' })
  @MaxLength(250, { message: 'Boshlanishi maksimal 250 ta belgidan oshmasligi kerak' })
  started: string;

  @IsString({ message: 'Tugashi matn bo‘lishi kerak' })
  @IsNotEmpty({ message: 'Tugashi bo‘sh bo‘lishi mumkin emas' })
  @MaxLength(250, { message: 'Tugashi maksimal 250 ta belgidan oshmasligi kerak' })
  ended: string;
}
