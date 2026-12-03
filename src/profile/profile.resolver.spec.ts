import { Test, TestingModule } from '@nestjs/testing';
import { ProfileResolver } from './profile.resolver.js';
import { ProfileService } from './profile.service.js';

describe('ProfileResolver', () => {
  let resolver: ProfileResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProfileResolver,
        {
          provide: ProfileService,
          useValue: {
            getProfileById: vi.fn(),
            getProfiles: vi.fn(),
          },
        },
      ],
    }).compile();

    resolver = module.get<ProfileResolver>(ProfileResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
