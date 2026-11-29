import { Injectable } from '@nestjs/common';
import type { Contract } from '../prisma/contract.js';
import type { CreateInput, MutationUpdateInput } from '@prisma/orm-postgres/orm-client';
import { DatabaseService } from '../database/database.service.js';

@Injectable()
export class UsersService {
  constructor(private readonly db: DatabaseService) {}

  async create(createUserDto: CreateInput<Contract, 'User'>) {
    await this.db.orm.User.create(createUserDto);
    return 'This action adds a new user';
  }

  async findAll() {
    return this.db.orm.User.all();
  }

  async findOne(id: number) {
    return this.db.orm.User.where((u) => u.id.eq(id)).first();
  }

  async update(id: number, updateUserDto: MutationUpdateInput<Contract, 'User'>) {
    await this.db.orm.User.where((u) => u.id.eq(id)).update(updateUserDto);
    return `This action updates a #${id} user`;
  }

  async remove(id: number) {
    await this.db.orm.User.where((u) => u.id.eq(id)).delete();
    return `This action removes a #${id} user`;
  }
}
  