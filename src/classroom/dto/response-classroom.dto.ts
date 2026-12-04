import { AutoMap } from '@automapper/classes';

export class ResponseClassroomDto {
  @AutoMap()
  roomNumber: number;

  @AutoMap()
  roomName: string;

  @AutoMap()
  academicYear: string;

  @AutoMap()
  homeroomTeacher: string;
}
