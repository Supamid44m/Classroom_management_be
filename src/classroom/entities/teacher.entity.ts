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

@Entity('teachers')
export class Teacher {
  @AutoMap()
  @PrimaryGeneratedColumn()
  id: number;

  @AutoMap()
  @Column({ name: 'teacher_code',})
  teacherCode: string;

  @AutoMap()
  @Column({ name: 'prefix_id' })
  prefixId: number;

  @AutoMap()
  @Column({ name: 'first_name' })
  firstName: string;

  @AutoMap()
  @Column({ name: 'last_name' })
  lastName: string;

  @AutoMap(() => MasterPrefix)
  @ManyToOne(() => MasterPrefix, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'prefix_id' })
  prefix: MasterPrefix;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt: Date | null;
}
