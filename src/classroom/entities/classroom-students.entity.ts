import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  DeleteDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { AutoMap } from '@automapper/classes';
import { Classroom } from './classroom.entity';
import { Student } from 'src/student/entities/student.entity';

@Entity('classroom_students')
export class ClassroomStudent {
  @AutoMap()
  @PrimaryGeneratedColumn()
  id: number;

  @AutoMap()
  @Column({ name: 'classroom_id' })
  classroomId: number;

  @AutoMap()
  @Column({ name: 'student_id' })
  studentId: number;

  @AutoMap()
  @Column({ name: 'academic_year' })
  academicYear: string;

  @AutoMap(() => Classroom)
  @ManyToOne(() => Classroom)
  @JoinColumn({ name: 'classroom_id' })
  classroom: Classroom;

  @AutoMap(() => Student)
  @ManyToOne(() => Student)
  @JoinColumn({ name: 'student_id' })
  student: Student;

  @CreateDateColumn({
    name: 'added_at',
    type: 'datetime',
    precision: 0,
    default: () => 'CURRENT_TIMESTAMP',
  })
  addedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at', type: 'datetime', precision: 0 })
  deletedAt: Date | null;
}
