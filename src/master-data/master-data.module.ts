import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MasterDataService } from './master-data.service';
import { MasterDataController } from './master-data.controller';
import { Teacher } from '../classroom/entities/teacher.entity';
import { Student } from '../student/entities/student.entity';
import { GradeLevel } from '../entity/grade-level.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Teacher, Student, GradeLevel])],
  controllers: [MasterDataController],
  providers: [MasterDataService],
})
export class MasterDataModule {}
