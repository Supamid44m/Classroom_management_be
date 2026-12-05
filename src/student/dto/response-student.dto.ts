import { AutoMap } from '@automapper/classes';

export class ResponseStudentDto {
  @AutoMap()
  id: number;

  @AutoMap()
  studentCode: string;

  @AutoMap()
  prefixId: number;

  @AutoMap()
  prefix: string;

  @AutoMap()
  firstName: string;

  @AutoMap()
  lastName: string;

  @AutoMap()
  genderId: number;

  @AutoMap()
  gender: string;

  @AutoMap()
  birthDate: Date;

  @AutoMap()
  gradeLevelId: number;

  @AutoMap()
  gradeLevel: string;
}
