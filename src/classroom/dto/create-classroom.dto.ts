import { AutoMap } from '@automapper/classes';
import { Transform } from 'class-transformer';
import { normalizeAcademicYear } from '../../utils/academicYear';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateClassroomDto {
  @IsNumber()
  @AutoMap()
  roomNo: number;

  @IsString()
  @IsNotEmpty()
  @AutoMap()
  roomName: string;

  @Transform(({ value }) => normalizeAcademicYear(value))
  @IsString()
  @IsNotEmpty()
  @AutoMap()
  academicYear: string;

  @IsNumber()
  @AutoMap()
  gradeLevelId: number;

  @IsNumber()
  @AutoMap()
  homeroomTeacherId: number;
}
