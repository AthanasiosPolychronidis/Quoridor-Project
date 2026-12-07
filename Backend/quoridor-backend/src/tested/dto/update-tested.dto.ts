import { PartialType } from '@nestjs/mapped-types';
import { CreateTestedDto } from './create-tested.dto.js';

export class UpdateTestedDto extends PartialType(CreateTestedDto) {
  id: number;
}
