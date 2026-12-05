import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { Classroom } from './classroom/entities/classroom.entity';
import { Student } from './student/entities/student.entity';
import { ClassroomStudent } from './classroom/entities/classroom-students.entity';
import { Teacher } from './classroom/entities/teacher.entity';
import { GradeLevel } from './entity/grade-level.entity';
import { MasterGender } from './entity/master-gender.entity';
import { MasterPrefix } from './entity/master-prefix.entity';
import { ClassroomModule } from './classroom/classroom.module';
import { DataSource } from 'typeorm';
import { StudentModule } from './student/student.module';
import { classes } from '@automapper/classes';
import { AutomapperModule } from '@automapper/nestjs';
import { dbConfig } from './config/db';
import { MasterDataModule } from './master-data/master-data.module';

@Module({
  imports: [
    AutomapperModule.forRoot({
      strategyInitializer: classes(),
    }),
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      ...dbConfig,
      entities: [
        Classroom,
        Student,
        Teacher,
        ClassroomStudent,
        GradeLevel,
        MasterGender,
        MasterPrefix,
      ],
      synchronize: false,      
    }),
    ClassroomModule,
    StudentModule,
    MasterDataModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {
    constructor(private dataSource: DataSource) {}
}
