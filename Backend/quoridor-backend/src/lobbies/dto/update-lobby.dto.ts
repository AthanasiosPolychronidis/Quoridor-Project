import { PartialType } from '@nestjs/mapped-types';
import { CreateLobbyDto } from './create-lobby.dto.js';

export class UpdateLobbyDto extends PartialType(CreateLobbyDto) {}
