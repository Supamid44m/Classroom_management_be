import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
} from 'typeorm';
import { AutoMap } from '@automapper/classes';


@Entity('classroom_students')
export class ClassroomStudent {}