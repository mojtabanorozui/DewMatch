import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Put,
  Req,
  UseGuards,
  ValidationPipe,
} from '@nestjs/common';
import { SupabaseAuthGuard } from '../auth/guards/supabase-auth.guard.js';
import type { AuthenticatedRequest } from '../auth/types/authenticated-request.js';
import { CreateProfileDto } from './dto/create-profile-dto.js';
import { UpdateProfileDto } from './dto/update-profile-dto.js';
import { ProfilesService } from './profiles.service.js';

@Controller('profiles')
export class ProfilesController {
  constructor(private profilesService: ProfilesService) {}
  @Get()
  @UseGuards(SupabaseAuthGuard)
  findAll() {
    return this.profilesService.findAll();
  }

  @Get('me')
  @UseGuards(SupabaseAuthGuard)
  findMyProfile(@Req() req: AuthenticatedRequest) {
    return this.profilesService.findMyProfile(req.user.id);
  }

  @Post()
  @UseGuards(SupabaseAuthGuard)
  create(
    @Req() req: AuthenticatedRequest,
    @Body(new ValidationPipe()) createProfileDto: CreateProfileDto,
  ) {
    return this.profilesService.create(createProfileDto, req.user.id);
  }

  @Put('me')
  @UseGuards(SupabaseAuthGuard)
  updateMyProfile(
    @Req() req: AuthenticatedRequest,
    @Body(new ValidationPipe()) updateProfileDto: UpdateProfileDto,
  ) {
    return this.profilesService.UpdateMyProfile(req.user.id, updateProfileDto);
  }

  @Delete('me')
  @UseGuards(SupabaseAuthGuard)
  @HttpCode(HttpStatus.NO_CONTENT)
  removeMyProfile(@Req() req: AuthenticatedRequest) {
    return this.profilesService.DeleteMyProfile(req.user.id);
  }
}
