import {
  IsString,
  IsEmail,
  MinLength,
  MaxLength,
  Matches,
  IsOptional,
  IsEnum,
} from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { RoleName } from '@prisma/client';

export class UpdateUserDto {
  @ApiPropertyOptional({
    description: 'Username',
    example: 'johndoe',
  })
  @IsOptional()
  @IsString()
  @MinLength(3)
  @MaxLength(50)
  @Matches(/^[a-zA-Z0-9_]+$/, {
    message: 'Username can only contain letters, numbers, and underscores',
  })
  username?: string;

  @ApiPropertyOptional({
    description: 'Email address',
    example: 'john@example.com',
  })
  @IsOptional()
  @IsEmail()
  @MaxLength(100)
  email?: string;
}

export class UpdatePasswordDto {
  @ApiPropertyOptional({
    description: 'Current password',
    example: 'oldpassword123',
  })
  @IsString()
  @MinLength(1)
  currentPassword: string;

  @ApiPropertyOptional({
    description: 'New password',
    example: 'newpassword123',
  })
  @IsString()
  @MinLength(6)
  @MaxLength(100)
  newPassword: string;
}

export class AdminUpdateUserDto extends UpdateUserDto {
  @ApiPropertyOptional({
    description: 'User role (admin only)',
    enum: RoleName,
  })
  @IsOptional()
  @IsEnum(RoleName)
  role?: RoleName;
}
