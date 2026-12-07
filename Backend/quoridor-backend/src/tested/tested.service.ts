import { Injectable } from '@nestjs/common';
import { CreateTestedDto } from './dto/create-tested.dto.js';
import { UpdateTestedDto } from './dto/update-tested.dto.js';

@Injectable()
export class TestedService {
  create(createTestedDto: CreateTestedDto) {
    return 'This action adds a new tested';
  }

  findAll() {
    return `This action returns all tested`;
  }

  findOne(id: number) {
    return `This action returns a #${id} tested`;
  }

  update(id: number, updateTestedDto: UpdateTestedDto) {
    return `This action updates a #${id} tested`;
  }

  remove(id: number) {
    return `This action removes a #${id} tested`;
  }
}
