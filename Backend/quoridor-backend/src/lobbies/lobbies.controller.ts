import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { LobbiesService } from './lobbies.service.js';
import { CreateLobbyDto } from './dto/create-lobby.dto.js';
import { UpdateLobbyDto } from './dto/update-lobby.dto.js';

@Controller('lobbies')
export class LobbiesController {
  constructor(private readonly lobbiesService: LobbiesService) {}

  @Post()
  create(@Body() createLobbyDto: CreateLobbyDto) {
    return this.lobbiesService.create(createLobbyDto);
  }

  @Get()
  findAll() {
    return this.lobbiesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.lobbiesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateLobbyDto: UpdateLobbyDto) {
    return this.lobbiesService.update(+id, updateLobbyDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.lobbiesService.remove(+id);
  }
}
