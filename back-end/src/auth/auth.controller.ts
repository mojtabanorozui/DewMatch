import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { LoginDto } from '../profiles/dto/login-dto.js';
import { SignupDto } from '../profiles/dto/signup-dto.js';
import { AuthService } from './auth.service.js';
import { SupabaseAuthGuard } from './guards/supabase-auth.guard.js';
import type { AuthenticatedRequest } from './types/authenticated-request.js';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('signup')
  signup(@Body() signupDto: SignupDto) {
    return this.authService.signUp(signupDto.email, signupDto.password);
  }
  @Post('login')
  login(@Body() loginDto: LoginDto) {
    return this.authService.signIn(loginDto.email, loginDto.password);
  }
  @Get('me')
  @UseGuards(SupabaseAuthGuard)
  getMe(@Req() req: AuthenticatedRequest) {
    return req.user;
  }
}
