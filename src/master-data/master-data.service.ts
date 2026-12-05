import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Teacher } from '../classroom/entities/teacher.entity';
import { Student } from '../student/entities/student.entity';
import { GradeLevel } from '../entity/grade-level.entity';
import { MasterGender } from '../entity/master-gender.entity';
import { MasterPrefix } from '../entity/master-prefix.entity';
import {
  ResponseGenderDto,
  ResponseGradeLevelDto,
  ResponseMasterDataDto,
  ResponsePrefixDto,
} from './dto/response-master-data.dto';

@Injectable()
export class MasterDataService {
  constructor(
    @InjectRepository(Teacher) private teacherRepository: Repository<Teacher>,
    @InjectRepository(Student) private studentRepository: Repository<Student>,
    @InjectRepository(GradeLevel)
    private gradeLevelRepository: Repository<GradeLevel>,
    @InjectRepository(MasterGender)
    private genderRepository: Repository<MasterGender>,
    @InjectRepository(MasterPrefix)
    private prefixRepository: Repository<MasterPrefix>,
  ) {}

  async findAllTeachers(): Promise<ResponseMasterDataDto[]> {
    const rows = await this.teacherRepository.find({
      relations: { prefix: true },
      order: { firstName: 'ASC', lastName: 'ASC' },
    });
    return rows.map((r) => this.toDto(r));
  }

  async findAllStudents(): Promise<ResponseMasterDataDto[]> {
    const rows = await this.studentRepository.find({
      relations: { prefix: true },
      order: { firstName: 'ASC', lastName: 'ASC' },
    });
    return rows.map((r) => this.toDto(r));
  }

  async findAllGradeLevels(): Promise<ResponseGradeLevelDto[]> {
    const rows = await this.gradeLevelRepository.find({
      order: { sortOrder: 'ASC' },
    });
    return rows.map((r) => ({
      id: r.id,
      code: r.code,
      name: r.name,
      fullName: r.fullName,
    }));
  }

  async findAllGenders(): Promise<ResponseGenderDto[]> {
    const rows = await this.genderRepository.find({
      where: { isActive: 1 },
      order: { sortOrder: 'ASC' },
    });
    return rows.map((r) => ({ id: r.id, name: r.name }));
  }

  async findAllPrefixes(): Promise<ResponsePrefixDto[]> {
    const rows = await this.prefixRepository.find({
      where: { isActive: 1 },
      order: { sortOrder: 'ASC' },
    });
    return rows.map((r) => ({ id: r.id, name: r.name, genderId: r.genderId }));
  }

  private toDto(r: Teacher | Student): ResponseMasterDataDto {
    return {
      id: r.id,
      prefixName: r.prefix?.name ?? '',
      firstName: r.firstName,
      lastName: r.lastName,
    };
  }
}
