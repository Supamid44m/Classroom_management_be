import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { env } from 'process';
import { ClassroomModule } from './classroom/classroom.module';
import { DataSource } from 'typeorm';
import { Classroom } from './classroom/entities/classroom.entity';
import { Student } from './student/entities/student.entity';
import { ClassroomStudent } from './classroom/entities/classroom-students.entity';
import { Teacher } from './classroom/entities/teacher.entity';
import { StudentModule } from './student/student.module';
import { classes } from '@automapper/classes';
import { AutomapperModule } from '@automapper/nestjs';

@Module({
  imports: [
    AutomapperModule.forRoot({
      strategyInitializer: classes(),
    }),
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: env.DB_HOST,
      port: Number(env.DB_PORT) || 3306,
      username: env.DB_USERNAME,
      password: env.DB_PASSWORD,
      database: env.DB_NAME,
      entities: [Classroom, Student, Teacher, ClassroomStudent],
      synchronize: true,
    }),
    ClassroomModule,
    StudentModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {
    constructor(private dataSource: DataSource) {}
}
