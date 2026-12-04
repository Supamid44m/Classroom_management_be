import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';
import { AutoMap } from '@automapper/classes';

@Entity('grade_levels')
export class GradeLevel {
  @AutoMap()
  @PrimaryGeneratedColumn()
  id: number;

  @AutoMap()
  @Column()
  code: string;

  @AutoMap()
  @Column()
  name: string;

  @AutoMap()
  @Column({ name: 'full_name' })
  fullName: string;

  @AutoMap()
  @Column()
  stage: string;

  @AutoMap()
  @Column({ name: 'sort_order' })
  sortOrder: number;
}
