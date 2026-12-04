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
import { MasterPrefix } from '../../entity/master-prefix.entity';
import { MasterGender } from '../../entity/master-gender.entity';
import { GradeLevel } from '../../entity/grade-level.entity';

@Entity('students')
export class Student {
  @AutoMap()
  @PrimaryGeneratedColumn()
  id: number;

  @AutoMap()
  @Column({ name: 'student_code', })
  studentCode: string;

  @AutoMap()
  @Column({ name: 'prefix_id' })
  prefixId: number;

  @AutoMap()
  @Column({ name: 'first_name' })
  firstName: string;

  @AutoMap()
  @Column({ name: 'last_name' })
  lastName: string;

  @AutoMap()
  @Column({ name: 'gender_id' })
  genderId: number;

  @AutoMap()
  @Column({ name: 'birth_date', type: 'date' })
  birthDate: Date;

  @AutoMap()
  @Column({ name: 'grade_level_id' })
  gradeLevelId: number;

  @ManyToOne(() => MasterPrefix, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'prefix_id' })
  prefix: MasterPrefix;

  @ManyToOne(() => MasterGender, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'gender_id' })
  gender: MasterGender;

  @ManyToOne(() => GradeLevel, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'grade_level_id' })
  gradeLevel: GradeLevel;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt: Date | null;
}
