import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

export interface Profile {
    id: string;
    name: string;
    description: string | null;
}

@Injectable()
export class ProfileService {
   
    constructor(private readonly prisma: PrismaService) {}
    async getProfiles(): Promise<Profile[]> {
        return await this.prisma.profile.findMany();
    }

    async getProfileById(id: string): Promise<Profile | null> {
        return await this.prisma.profile.findUnique({ where: { id } });
    }
}
