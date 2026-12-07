import { Test, TestingModule } from '@nestjs/testing';
import { ProfileRepository } from './profile.repository.js';
import { ProfileService } from './profile.service.js';

describe('ProfileService', () => {
  let service: ProfileService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProfileService,
        {
          provide: ProfileRepository,
          useValue: {
            findAll: vi.fn(),
            findById: vi.fn(),
            findSkillsByProfileId: vi.fn(),
            findExperiencesByProfileId: vi.fn(),
            findProjectsByProfileId: vi.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<ProfileService>(ProfileService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
