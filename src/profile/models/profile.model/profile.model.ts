import { Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class ProfileModel {
    @Field(() => String) id: string;
    @Field(() => String) name!: string;
    @Field(() => String, { nullable: true }) description!: string | null;
}
