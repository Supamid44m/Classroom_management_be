import { createMap, forMember, mapFrom } from '@automapper/core';
import type { Mapper } from '@automapper/core';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { Injectable } from '@nestjs/common';
import { Student } from '../entities/student.entity';
import { ResponseStudentDto } from '../dto/response-student.dto';
import { CreateStudentDto } from '../dto/create-student.dto';

@Injectable()
export class StudentProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  override get profile() {
    return (mapper: Mapper) => {
      createMap(
        mapper,
        Student,
        ResponseStudentDto,
        forMember(
          (d) => d.prefix,
          mapFrom((s) => s.prefix?.name ?? ''),
        ),
        forMember(
          (d) => d.gender,
          mapFrom((s) => s.gender?.name ?? ''),
        ),
        forMember(
          (d) => d.gradeLevel,
          mapFrom((s) => s.gradeLevel?.name ?? ''),
        ),
      );
      createMap(mapper, CreateStudentDto, Student);
    };
  }
}
