import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client.ts';
import 'dotenv/config';
import anen from './data/Anen.json' with { type: 'json' };

class ProfileSeedBuilder {
  constructor(prisma) { this.prisma = prisma; }
  with = (property, value) => { this[property] = value; return this; }

  async execute() {
    if (!this.profile) {
      throw new Error('Profile is required');
    }

    const {profile} = this;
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


function main(profile) {
  const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }), });
  new ProfileSeedBuilder(prisma)
    .with('profile', profile.profile)
    .with('skills', profile.skills)
    .with('experiences', profile.experiences)
    .with('projects', profile.projects)
    .execute()
    .catch((error) => {
      console.error(error);
      process.exitCode = 1;
    })
    .finally(async () => {
      await prisma.$disconnect();
    });
}

main(anen);