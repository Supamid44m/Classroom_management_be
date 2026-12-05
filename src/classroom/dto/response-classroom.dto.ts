import { AutoMap } from '@automapper/classes';

export class HomeroomTeacherDto {
  id: number;
  name: string;
}

export class ResponseClassroomDto {

  @AutoMap()
  id: number;

  @AutoMap()
  roomNumber: number;

  @AutoMap()
  roomName: string;

  @AutoMap()
  academicYear: string;

  @AutoMap()
  gradeLevelId: number;

  homeroomTeacher: HomeroomTeacherDto | null;
}
