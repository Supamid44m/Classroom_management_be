import { AutoMap } from '@automapper/classes';

export class ResponseStudentDto {
  @AutoMap()
  id: number;

  @AutoMap()
  studentCode: string;

  @AutoMap()
  prefix: string;

  @AutoMap()
  firstName: string;

  @AutoMap()
  lastName: string;

  @AutoMap()
  gender: string;

  @AutoMap()
  birthDate: Date;

  @AutoMap()
  gradeLevel: string;
}
