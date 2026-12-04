import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { AutoMap } from '@automapper/classes';
import { MasterGender } from './master-gender.entity';

@Entity('master_prefix')
export class MasterPrefix {
  @AutoMap()
  @PrimaryGeneratedColumn()
  id: number;

  @AutoMap()
  @Column()
  name: string;

  @AutoMap()
  @Column({ name: 'short_name' })
  shortName: string;

  @AutoMap()
  @Column({ name: 'gender_id' })
  genderId: number;

  @AutoMap(() => MasterGender)
  @ManyToOne(() => MasterGender, { createForeignKeyConstraints: false })
  @JoinColumn({ name: 'gender_id' })
  gender: MasterGender;

  @AutoMap()
  @Column({ name: 'sort_order' })
  sortOrder: number;

  @AutoMap()
  @Column({ name: 'is_active', default: 1 })
  isActive: number;
}
