import { IsInt, IsPositive } from 'class-validator';

export class ClassRoomStudentDto {
  @IsInt()
  @IsPositive()
  studentId: number;
}
