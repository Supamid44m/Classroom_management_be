import { AutoMap } from '@automapper/classes';
import { Type } from 'class-transformer';
import { IsDate, IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateStudentDto {
  @IsString()
  @IsNotEmpty()
  @AutoMap()
  studentCode: string;

  @IsNumber()
  @AutoMap()
  prefixId: number;

  @IsString()
  @IsNotEmpty()
  @AutoMap()
  firstName: string;

  @IsString()
  @IsNotEmpty()
  @AutoMap()
  lastName: string;

  @IsNumber()
  @AutoMap()
  genderId: number;

  @Type(() => Date)
  @IsDate()
  @AutoMap()
  birthDate: Date;

  @IsNumber()
  @AutoMap()
  gradeLevelId: number;
}
