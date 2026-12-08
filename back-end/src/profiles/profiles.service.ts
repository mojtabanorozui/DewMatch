import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service.js';
import { CreateProfileDto } from './dto/create-profile-dto.js';
import { UpdateProfileDto } from './dto/update-profile-dto.js';

@Injectable()
export class ProfilesService {
  constructor(private supabaseService: SupabaseService) {}

  async findAll() {
    const supabase = this.supabaseService.getClient();

    const { data, error } = await supabase.from('profiles').select('*');

    if (error) {
      throw new InternalServerErrorException('failed to retrieve profile');
    }
    return data;
  }
  async findMyProfile(userId: string) {
    const supabase = this.supabaseService.getClient();
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle(); // If the profile exists → data contains the profile.
    //If it doesn't exist → data is null.
    // If the database query fails → error contains the database error.
    if (error) {
      throw new InternalServerErrorException('Failed to retrieve profile ');
    }

    if (!data) {
      throw new NotFoundException(`profile with ${userId} not found`);
    }
    return data;
  }
  async create(createProfileDto: CreateProfileDto, userid: string) {
    const supabase = this.supabaseService.getClient();
    const { data, error } = await supabase
      .from('profiles')
      .insert({
        name: createProfileDto.name,
        description: createProfileDto.description,
        user_id: userid,
      })
      .select()
      .single();
    if (error) {
      console.error(error);

      throw new InternalServerErrorException('Failed to create profile ');
    }
    return data;
  }
  async UpdateMyProfile(userid: string, updateProfileDto: UpdateProfileDto) {
    const supabase = this.supabaseService.getClient();

    const { data, error } = await supabase
      .from('profiles')
      .update(updateProfileDto)
      .eq('user_id', userid)
      .select()
      .maybeSingle();

    if (error) {
      throw new InternalServerErrorException('Failed to update profile');
    }

    if (!data) {
      throw new NotFoundException('Profile not found');
    }

    return data;
  }
  async DeleteMyProfile(userId: string) {
    const supabase = this.supabaseService.getClient();

    const { data, error } = await supabase
      .from('profiles')
      .delete()
      .eq('user_id', userId)
      .select();

    if (error) {
      throw new InternalServerErrorException('Failed to delete profile');
    }

    if (!data || data.length === 0) {
      throw new NotFoundException('Profile not found');
    }

    return { message: 'Profile deleted successfully' };
  }
}
