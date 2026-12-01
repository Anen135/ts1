import { Args, Int, Query, Resolver } from '@nestjs/graphql';
import { ProfileModel } from './models/profile.model/profile.model.js';
import { ProfileService } from './profile.service.js';

@Resolver(() => ProfileModel)
export class ProfileResolver {
    constructor(private readonly profileService: ProfileService) {}
    @Query(() => ProfileModel, { name: 'profile', nullable: true })
    async getProfile(@Args('id', { type: () => String }) id: string) : Promise<ProfileModel | null> {
        return await this.profileService.getProfileById(id);
    }

    @Query(() => [ProfileModel], { name: 'profiles' })
    async getAllProfiles() : Promise<ProfileModel[]> {
        return await this.profileService.getProfiles();
    }
}
