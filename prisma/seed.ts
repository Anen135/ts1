import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client.js';
import 'dotenv/config';
import anen from './data/Anen.json' with { type: 'json' };

const seedData: SeedData = anen;

export type ProfileSeedData = {
  id: string;
  name: string;
  description: string | null;
  github: string | null;
  linkedin: string | null;
};

export type SkillSeedData = {
  name: string;
  tags: string[];
};

export type ExperienceSeedData = {
  id: string;
  title: string;
  company: string;
  startDate: string;
  endDate: string | null;
  description: string | null;
  achievements: string[];
};

export type ProjectSeedData = {
  id: string;
  name: string;
  description: string | null;
  startDate: string;
  endDate: string | null;
  url: string | null;
};

export type SeedData = {
  profile: ProfileSeedData;
  skills: SkillSeedData[];
  experiences: ExperienceSeedData[];
  projects: ProjectSeedData[];
};

class ProfileSeedBuilder {
  private profile?: ProfileSeedData;
  private skills: SkillSeedData[] = [];
  private experiences: ExperienceSeedData[] = [];
  private projects: ProjectSeedData[] = [];

  constructor(private readonly prisma: PrismaClient) {}

  withProfile(profile: ProfileSeedData): this {
    this.profile = profile;
    return this;
  }

  withSkills(skills: SkillSeedData[]): this {
    this.skills = skills;
    return this;
  }

  withExperiences(experiences: ExperienceSeedData[]): this {
    this.experiences = experiences;
    return this;
  }

  withProjects(projects: ProjectSeedData[]): this {
    this.projects = projects;
    return this;
  }

  async execute(): Promise<void> {
    if (!this.profile) {
      throw new Error('Profile is required');
    }

    const profile = this.profile;
    await this.prisma.$transaction(async (tx) => {
      await tx.experience.deleteMany();
      await tx.profile.deleteMany();
      await tx.skill.deleteMany();
      await tx.project.deleteMany();
      await tx.profile.upsert({
        where: { id: profile.id },
        create: profile,
        update: profile,
      });

      for (const skill of this.skills) {
        await tx.skill.upsert({
          where: { name: skill.name },
          create: skill,
          update: { tags: skill.tags },
        });
      }

      await tx.profile.update({
        where: { id: profile.id },
        data: {
          skills: {
            set: this.skills.map((skill) => ({
              name: skill.name,
            })),
          },
        },
      });

      for (const experience of this.experiences) {
        const data = {
          ...experience,
          startDate: new Date(experience.startDate),
          endDate: experience.endDate ? new Date(experience.endDate) : null,
        };

        await tx.experience.upsert({
          where: { id: experience.id },
          create: {
            ...data,
            profile: { connect: { id: profile.id } },
          },
          update: {
            ...data,
            profile: { connect: { id: profile.id } },
          },
        });
      }

      for (const project of this.projects) {
        const data = {
          ...project,
          startDate: new Date(project.startDate),
          endDate: project.endDate ? new Date(project.endDate) : null,
        };

        await tx.project.upsert({
          where: { id: project.id },
          create: data,
          update: data,
        });
      }

      await tx.profile.update({
        where: { id: profile.id },
        data: {
          projects: {
            set: this.projects.map((project) => ({
              id: project.id,
            })),
          },
        },
      });
    });
  }
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

new ProfileSeedBuilder(prisma)
  .withProfile(seedData.profile)
  .withSkills(seedData.skills)
  .withExperiences(seedData.experiences)
  .withProjects(seedData.projects)
  .execute()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
