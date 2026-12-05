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
  async findOne(id: string) {
    const supabase = this.supabaseService.getClient();
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', id)
      .maybeSingle(); // If the profile exists → data contains the profile.
    //If it doesn't exist → data is null.
    // If the database query fails → error contains the database error.
    if (error) {
      throw new InternalServerErrorException('Failed to retrieve profile ');
    }

    if (!data) {
      throw new NotFoundException(`profile with ${id} not found`);
    }
    return data;
  }
  async Create(createProfileDto: CreateProfileDto) {
    const supabase = this.supabaseService.getClient();
    const { data, error } = await supabase
      .from('profiles')
      .insert(createProfileDto)
      .select()
      .single();
    if (error) {
      throw new InternalServerErrorException('Failed to create profile ');
    }
    return data;
  }
  async Update(id: string, updateProfileDto: UpdateProfileDto) {
    const supabase = this.supabaseService.getClient();
    const { data, error } = await supabase
      .from('profiles')
      .update(updateProfileDto)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      throw new InternalServerErrorException('Failed to retrieve profile ');
    }
    if (!data) {
      throw new NotFoundException(`profiles with ${id} not found`);
    }
    return data;
  }
  async Delete(id: string) {
    const supabase = this.supabaseService.getClient();

    const { data, error } = await supabase
      .from('profiles')
      .delete()
      .eq('id', id)
      .select();
    if (error) {
      throw new InternalServerErrorException('Failed to Delete profile');
    }

    if (!data || data.length === 0) {
      throw new NotFoundException(`Profile with ${id} not found`);
      //Important: data is an array here, not a single object. That's why we check data.length.
    }

    return { message: 'Profile deleted successfully' };
  }
}
