import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class ProfileRepository {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.profile.findMany();
  }

  findById(id: string) {
    return this.prisma.profile.findUnique({ where: { id } });
  }

  findSkillsByProfileId(id: string) {
    return this.prisma.profile.findUniqueOrThrow({ where: { id } }).skills();
  }

  findExperiencesByProfileId(id: string) {
    return this.prisma.profile
      .findUniqueOrThrow({ where: { id } })
      .experiences();
  }

  findProjectsByProfileId(id: string) {
    return this.prisma.profile.findUniqueOrThrow({ where: { id } }).projects();
  }
}
