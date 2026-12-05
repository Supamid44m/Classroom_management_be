import { ApiProperty } from '@nestjs/swagger';
import { AutoMap } from '@automapper/classes';
import { Type } from 'class-transformer';
import { IsDate, IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateStudentDto {
  @IsString()
  @IsNotEmpty()
  @AutoMap()
  @ApiProperty({ example: 'S001' })
  studentCode: string;

  @IsNumber()
  @AutoMap()
  @ApiProperty({ example: 1 })
  prefixId: number;

  @IsString()
  @IsNotEmpty()
  @AutoMap()
  @ApiProperty({ example: 'สมชาย' })
  firstName: string;

  @IsString()
  @IsNotEmpty()
  @AutoMap()
  @ApiProperty({ example: 'ใจดี' })
  lastName: string;

  @IsNumber()
  @AutoMap()
  @ApiProperty({ example: 1 })
  genderId: number;

  @Type(() => Date)
  @IsDate()
  @AutoMap()
  @ApiProperty({ example: '2015-05-20' })
  birthDate: Date;

  @IsNumber()
  @AutoMap()
  @ApiProperty({ example: 1 })
  gradeLevelId: number;
}
