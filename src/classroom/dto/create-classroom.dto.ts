import { ApiProperty } from '@nestjs/swagger';
import { AutoMap } from '@automapper/classes';
import { Transform } from 'class-transformer';
import { normalizeAcademicYear } from '../../utils/academicYear';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateClassroomDto {
  @IsNumber()
  @AutoMap()
  @ApiProperty({ example: 1 })
  roomNo: number;

  @IsString()
  @IsNotEmpty()
  @AutoMap()
  @ApiProperty({ example: 'ห้อง 1/1' })
  roomName: string;

  @Transform(({ value }) => normalizeAcademicYear(value))
  @IsString()
  @IsNotEmpty()
  @AutoMap()
  @ApiProperty({ example: '2569' })
  academicYear: string;

  @IsNumber()
  @AutoMap()
  @ApiProperty({ example: 1 })
  gradeLevelId: number;

  @IsNumber()
  @AutoMap()
  @ApiProperty({ example: 1 })
  homeroomTeacherId: number;
}
