import { Module } from '@nestjs/common';
import { ClassroomService } from './classroom.service';
import { ClassroomController } from './classroom.controller';
import { Classroom } from './entities/classroom.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClassroomProfile } from './mapper/classroom-mapper';
import { Teacher } from './entities/teacher.entity';
import { ClassroomStudent } from './entities/classroom-students.entity';
import { Student } from 'src/student/entities/student.entity';

@Module({
  imports:[TypeOrmModule.forFeature([Classroom,Teacher,Student,ClassroomStudent])],
  controllers: [ClassroomController],
  providers: [ClassroomService, ClassroomProfile],
})
export class ClassroomModule {}
