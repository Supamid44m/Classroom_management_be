import { Controller, Get } from '@nestjs/common';
import { MasterDataService } from './master-data.service';

@Controller('master-data')
export class MasterDataController {
  constructor(private readonly masterDataService: MasterDataService) {}

  @Get('teachers')
  findAllTeachers() {
    return this.masterDataService.findAllTeachers();
  }

  @Get('students')
  findAllStudents() {
    return this.masterDataService.findAllStudents();
  }

  @Get('grade-levels')
  findAllGradeLevels() {
    return this.masterDataService.findAllGradeLevels();
  }

  @Get('genders')
  findAllGenders() {
    return this.masterDataService.findAllGenders();
  }

  @Get('prefixes')
  findAllPrefixes() {
    return this.masterDataService.findAllPrefixes();
  }
}
