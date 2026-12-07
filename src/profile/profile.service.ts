import { Injectable } from '@nestjs/common';
import { ProfileRepository } from './profile.repository.js';
import type {
  Experience,
  Profile,
  Project,
  Skill,
} from '../generated/prisma/client.ts';

@Injectable()
export class ProfileService {
  constructor(private readonly profileRepository: ProfileRepository) {}

  async getProfiles(): Promise<Profile[]> {
    return this.profileRepository.findAll();
  }

  async getProfileById(id: string): Promise<Profile | null> {
    return this.profileRepository.findById(id);
  }

  async getSkillsByProfileId(id: string): Promise<Skill[]> {
    return this.profileRepository.findSkillsByProfileId(id);
  }

  async getExperiencesByProfileId(id: string): Promise<Experience[]> {
    return this.profileRepository.findExperiencesByProfileId(id);
  }

  async getProjectsByProfileId(id: string): Promise<Project[]> {
    return this.profileRepository.findProjectsByProfileId(id);
  }
}
