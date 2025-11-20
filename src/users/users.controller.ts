import {
  Controller,
  Post,
  Body,
  Patch,
  Param,
  Get,
  Query,
  ParseIntPipe,
} from '@nestjs/common';
import { User } from './user.entity';
import { UserService } from './users.service';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  // POST /users
  @Post()
  create(@Body('country') country?: string): Promise<User> {
    console.log({ countryFromController: country });
    return this.userService.create({ country });
  }

  //Post-user(1)
  @Post('createbyfullname')
  createBYFullname(@Body('fullName') fullName?: string): Promise<User> {
    return this.userService.createBYFullname(fullName);
  }

  // PATCH /users/:id/country
  @Patch(':id/country')
  updateCountry(
    @Param('id', ParseIntPipe) id: number,
    @Body('country') newCountry: string,
  ): Promise<User> {
    return this.userService.updateCountry(id, newCountry);
  }

  // GET /users/default-country
  @Get('default-country')
  findDefaultCountryUsers(): Promise<User[]> {
    return this.userService.findDefaultCountryUsers();
  }

  // GET /users/joined
  @Get('joined')
  findByJoiningDate(@Query('maxDate') maxDateString: string): Promise<User[]> {
    const maxDate = new Date(maxDateString);
    return this.userService.findByJoiningDate(maxDate);
  }
}
