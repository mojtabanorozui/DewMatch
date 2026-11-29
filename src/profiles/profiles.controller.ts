import { Body, Controller, Get, Param, Post, Put, Query } from '@nestjs/common';
import { CreateProfileDto } from './dto/create-profile-dto.js';
import { UpdateProfileDto } from './dto/update-profile-dto.js';
@Controller('profiles')
export class ProfilesController {
  @Get()
  findAll(@Query('location') location: string) {
    return [{ location }];
  }
  @Get(':id')
  findOne(@Param('id') id: number) {
    return { id };
  }
  @Get(':id')
  findOnee(@Param('id') id: number) {
    return { id };
  }
  @Post(':id')
  Create(@Body() createProfileDto: CreateProfileDto) {
    return {
      name: createProfileDto.name,
      description: createProfileDto.description,
      date: createProfileDto.date,
    };
  }
  @Put(':id')
  Update(@Body() @Param('id') id: string, UpdateProfileDto: UpdateProfileDto) {
    return {
      id,
      ...UpdateProfileDto,
    };
  }
}
