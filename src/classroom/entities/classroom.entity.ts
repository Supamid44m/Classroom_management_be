import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { AutoMap } from '@automapper/classes';
import { Teacher } from './teacher.entity';
import { GradeLevel } from '../../entity/grade-level.entity';

@Entity('classrooms')
export class Classroom {
  @AutoMap()
  @PrimaryGeneratedColumn()
  id: number;

  @AutoMap()
  @Column({ name: 'room_no' })
  roomNo: number;

  @AutoMap()
  @Column({ name: 'room_name' })
  roomName: string;

  @AutoMap()
  @Column({name: 'academic_year'})
  academicYear: string;

  @AutoMap()
  @Column({ name: 'grade_level_id' })
  gradeLevelId: number;

  @AutoMap()
  @Column({ name: 'homeroom_teacher_id' })
  homeroomTeacherId: number;

  @AutoMap(() => Teacher)
  @ManyToOne(() => Teacher)
  @JoinColumn({ name: 'homeroom_teacher_id' })
  teacher: Teacher;

  @AutoMap(() => GradeLevel)
  @ManyToOne(() => GradeLevel, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'grade_level_id' })
  gradeLevel: GradeLevel;

  @CreateDateColumn({
    name: 'created_at',
    type: 'datetime',
    precision: 0,
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt: Date;

  @UpdateDateColumn({
    name: 'updated_at',
    type: 'datetime',
    precision: 0,
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
  })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at', type: 'datetime', precision: 0 })
  deletedAt: Date | null;
}
