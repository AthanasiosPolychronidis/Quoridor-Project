import { Test, TestingModule } from '@nestjs/testing';
import { TestedGateway } from './tested.gateway.js';
import { TestedService } from './tested.service.js';

describe('TestedGateway', () => {
  let gateway: TestedGateway;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TestedGateway, TestedService],
    }).compile();

    gateway = module.get<TestedGateway>(TestedGateway);
  });

  it('should be defined', () => {
    expect(gateway).toBeDefined();
  });
});
