import { PartialType } from '@nestjs/mapped-types';
import { CreateLiniyaDto } from './create-liniya.dto';

export class UpdateLiniyaDto extends PartialType(CreateLiniyaDto) {}
