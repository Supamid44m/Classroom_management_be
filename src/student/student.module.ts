import { Classroom } from '../classroom/entities/classroom.entity';
import { ClassroomStudent } from '../classroom/entities/classroom-students.entity';
import { Module } from '@nestjs/common';
import { StudentService } from './student.service';
import { StudentController } from './student.controller';
import { Student } from './entities/student.entity';
import { StudentProfile } from './mapper/student.mapper';
import { TypeOrmModule } from 'node_modules/@nestjs/typeorm/dist/typeorm.module';

@Module({
  imports: [TypeOrmModule.forFeature([Student, Classroom, ClassroomStudent])],
  controllers: [StudentController],
  providers: [StudentService, StudentProfile],
})
export class StudentModule {}
