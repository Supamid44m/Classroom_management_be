import { AutoMap } from '@automapper/classes';
import { Transform } from 'class-transformer';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateClassroomDto {
  @IsNumber()
  @AutoMap()
  roomNo: number;

  @IsString()
  @IsNotEmpty()
  @AutoMap()
  roomName: string;

  @Transform(({ value }) => (typeof value === 'number' ? String(value) : value))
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
