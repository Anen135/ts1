import { Args, Parent, Query, ResolveField, Resolver } from '@nestjs/graphql';
import { Experience } from '../generated/graphql/experience/experience.model.ts';
import { Profile } from '../generated/graphql/profile/profile.model.ts';
import { Project } from '../generated/graphql/project/project.model.ts';
import { ProfileService } from './profile.service.js';
import { Skill } from '../generated/graphql/skill/skill.model.ts';

@Resolver(() => Profile)
export class ProfileResolver {
    constructor(private readonly profileService: ProfileService) {}
    @Query(() => Profile, { name: 'profile', nullable: true })
    async getProfile(@Args('id', { type: () => String }) id: string) : Promise<Profile | null> {
        return await this.profileService.getProfileById(id);
    }

    @ResolveField('skills', () => [Skill])
    async getSkills(@Parent() profile: Profile) : Promise<Skill[]> {
        return this.profileService.getSkillsByProfileId(profile.id);
    }

    @ResolveField('experiences', () => [Experience])
    getExperiences(@Parent() profile: Profile): Promise<Experience[]> {
        return this.profileService.getExperiencesByProfileId(profile.id);
    }

    @ResolveField('projects', () => [Project])
    getProjects(@Parent() profile: Profile): Promise<Project[]> {
        return this.profileService.getProjectsByProfileId(profile.id);
    }

    @Query(() => [Profile], { name: 'profiles' })
    async getAllProfiles() : Promise<Profile[]> {
        return await this.profileService.getProfiles();
    }
}
