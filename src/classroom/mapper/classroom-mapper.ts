import { createMap, forMember, mapFrom } from '@automapper/core';
import type { Mapper } from '@automapper/core';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { Injectable } from '@nestjs/common';
import { Classroom } from '../entities/classroom.entity';
import { ResponseClassroomDto } from '../dto/response-classroom.dto';
import { CreateClassroomDto } from '../dto/create-classroom.dto';

@Injectable()
export class ClassroomProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  override get profile() {
    return (mapper: Mapper) => {
      createMap(
        mapper,
        Classroom,
        ResponseClassroomDto,
        forMember(
          (d) => d.roomNumber,
          mapFrom((s) => s.roomNo),
        ),
        forMember(
          (d) => d.homeroomTeacher,
          mapFrom((s) =>
            s.teacher
              ? {
                  id: s.teacher.id,
                  name: `${s.teacher.prefix?.name ?? ''} ${s.teacher.firstName} ${s.teacher.lastName}`,
                }
              : null,
          ),
        ),
      );
      createMap(mapper, CreateClassroomDto, Classroom);
    };
  }
}
