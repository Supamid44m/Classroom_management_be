import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsPositive } from 'class-validator';

export class ClassRoomStudentDto {
  @IsInt()
  @IsPositive()
  @ApiProperty({ example: 1 })
  studentId: number;
}
