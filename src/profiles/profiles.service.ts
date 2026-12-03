import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { CreateProfileDto } from './dto/create-profile-dto.js';
import { UpdateProfileDto } from './dto/update-profile-dto.js';

@Injectable()
export class ProfilesService {
  private profiles = [
    {
      id: randomUUID(),
      name: 'Jacob Troll',
      description:
        'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa quis enim. Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut, imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede mollis pretium. Integer tincidunt. Cras dapibus. Vivamus elementum semper nisi. Aenean vulputate eleifend tellus. Aenean leo ligula, porttitor eu, consequat vitae, eleifend ac, enim. Aliquam lorem ante, dapibus in, viverra quis, feugiat a, tellus. Phasellus viverra nulla ut metus varius laoreet. Q',
    },
    {
      id: randomUUID(),
      name: 'Jacob bitch ass',
      description:
        'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa quis enim. Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut, imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede mollis pretium. Integer tincidunt. Cras dapibus. Vivamus elementum semper nisi. Aenean vulputate eleifend tellus. Aenean leo ligula, porttitor eu, consequat vitae, eleifend ac, enim. Aliquam lorem ante, dapibus in, viverra quis, feugiat a, tellus. Phasellus viverra nulla ut metus varius laoreet. Q',
    },
    {
      id: randomUUID(),
      name: ' Troll WarLord',
      description: 'yes',
    },
  ];
  findAll() {
    return this.profiles;
  }
  findOne(id: string) {
    const matchingProfile = this.profiles.find(
      (profiles) => profiles.id === id,
    );
    if (!matchingProfile) {
      throw new NotFoundException(`profile with ${id} not found`);
    }
    return matchingProfile;
  }
  Create(createProfileDto: CreateProfileDto) {
    const newProfile = {
      id: randomUUID(),
      ...createProfileDto,
    };
    this.profiles.push(newProfile);
    return newProfile;
  }
  Update(id: string, updateProfileDto: UpdateProfileDto) {
    const indexid = this.profiles.findIndex((profiles) => profiles.id === id);
    const updatedProfile = {
      ...this.profiles[indexid],
      ...updateProfileDto,
    };
    if (indexid === -1) {
      throw new NotFoundException(`Profile not found with right ${id}`);
    }
    this.profiles[indexid] = updatedProfile;
    return updatedProfile;
  }
  Delete(id: string) {
    const index = this.profiles.findIndex((profiles) => profiles.id === id);
    if (index === -1) {
      throw new NotFoundException('Profile not Found');
    }
    this.profiles.splice(index, 1);
    return { message: 'Profile delete succsefully' };
  }
}
