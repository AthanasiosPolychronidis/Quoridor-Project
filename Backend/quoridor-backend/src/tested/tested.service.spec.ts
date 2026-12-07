import { Test, TestingModule } from '@nestjs/testing';
import { TestedService } from './tested.service.js';

describe('TestedService', () => {
  let service: TestedService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TestedService],
    }).compile();

    service = module.get<TestedService>(TestedService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
