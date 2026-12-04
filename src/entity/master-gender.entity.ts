import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';
import { AutoMap } from '@automapper/classes';

@Entity('master_gender')
export class MasterGender {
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
  @Column({ name: 'name_en' })
  nameEn: string;

  @AutoMap()
  @Column({ name: 'sort_order' })
  sortOrder: number;

  @AutoMap()
  @Column({ name: 'is_active', default: 1 })
  isActive: number;
}
