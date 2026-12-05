export class StudentItemDto {
  id: number;
  name: string;
}

export class ResponseClassroomStudentDto {
  classroomId: number;
  students: StudentItemDto[];
}
