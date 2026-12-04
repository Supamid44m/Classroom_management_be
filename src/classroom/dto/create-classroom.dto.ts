import { AutoMap } from '@automapper/classes';

export class CreateClassroomDto {
  @AutoMap()
  roomNo: number;

  @AutoMap()
  roomName: string;

  @AutoMap()
  academicYear: string;

  @AutoMap()
  gradeLevelId: number;

  @AutoMap()
  homeroomTeacherId: number;
}
