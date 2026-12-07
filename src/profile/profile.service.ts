import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import type { Experience, Profile, Project, Skill } from '../generated/prisma/client.ts';

@Injectable()
export class ProfileService {
    constructor(private readonly prisma: PrismaService) {}
    async getProfiles(): Promise<Profile[]> {
        return await this.prisma.profile.findMany();
    }

    async getProfileById(id: string): Promise<Profile | null> {
        return await this.prisma.profile.findUnique({ where: { id } });
    }

    async getSkillsByProfileId(id: string): Promise<Skill[]> {
        return this.prisma.profile.findUniqueOrThrow({ where: { id } }).skills();
    }

    async getExperiencesByProfileId(id: string): Promise<Experience[]> {
        return this.prisma.profile.findUniqueOrThrow({ where: { id } }).experiences();
    }

    async getProjectsByProfileId(id: string): Promise<Project[]> {
        return this.prisma.profile.findUniqueOrThrow({ where: { id } }).projects();
    }
}
