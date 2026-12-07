import { WebSocketGateway, SubscribeMessage, MessageBody } from '@nestjs/websockets';
import { TestedService } from './tested.service.js';
import { CreateTestedDto } from './dto/create-tested.dto.js';
import { UpdateTestedDto } from './dto/update-tested.dto.js';

@WebSocketGateway(3050 , { cors: { origin: '*' } })
export class TestedGateway {
  constructor(private readonly testedService: TestedService) {}

  @SubscribeMessage('createTested')
  create(@MessageBody() createTestedDto: CreateTestedDto) {
    return this.testedService.create(createTestedDto);
  }

  @SubscribeMessage('findAllTested')
  findAll() {
    return this.testedService.findAll();
  }

  @SubscribeMessage('findOneTested')
  findOne(@MessageBody() id: number) {
    return this.testedService.findOne(id);
  }

  @SubscribeMessage('updateTested')
  update(@MessageBody() updateTestedDto: UpdateTestedDto) {
    return this.testedService.update(updateTestedDto.id, updateTestedDto);
  }

  @SubscribeMessage('removeTested')
  remove(@MessageBody() id: number) {
    return this.testedService.remove(id);
  }
}
