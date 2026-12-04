import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Student } from './entities/student.entity';
import { FindOptionsWhere, Like, Repository } from 'typeorm';
import checkExists from '../utils/sqlUtils';
import { QueryStudentDto } from './dto/query-student.dto';
import { ResponseStudentDto } from './dto/response-student';
import { PaginatedResponseDto } from '../common/dto/pagination.dto';
import { InjectMapper } from '@automapper/nestjs';
import type { Mapper } from '@automapper/core';

@Injectable()
export class StudentService {
  constructor(
    @InjectRepository(Student) private studentRepository: Repository<Student>,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  async create(
    createStudentDto: CreateStudentDto,
  ): Promise<ResponseStudentDto> {
    const exists = await this.studentRepository.existsBy({
      studentCode: createStudentDto.studentCode,
    });
    if (exists) {
      throw new ConflictException(
        `Student code ${createStudentDto.studentCode} already exists`,
      );
    }
    try {
      const student = this.studentRepository.create(createStudentDto);
      const saved = await this.studentRepository.save(student);
      return this.findOne(saved.id);
    } catch (error) {
      throw error;
    }
  }

  async findAll({
    page,
    limit,
    studentCode,
    firstName,
    lastName,
    genderId,
    gradeLevelId,
  }: QueryStudentDto): Promise<PaginatedResponseDto<ResponseStudentDto>> {
    const where: FindOptionsWhere<Student> = {};
    if (studentCode) where.studentCode = Like(`%${studentCode}%`);
    if (firstName) where.firstName = Like(`%${firstName}%`);
    if (lastName) where.lastName = Like(`%${lastName}%`);
    if (genderId !== undefined) where.genderId = genderId;
    if (gradeLevelId !== undefined) where.gradeLevelId = gradeLevelId;

    const [rows, total] = await this.studentRepository.findAndCount({
      where,
      relations: { prefix: true, gender: true, gradeLevel: true },
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
    });

    return {
      data: this.mapper.mapArray(rows, Student, ResponseStudentDto),
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        count: rows.length,
      },
    };
  }

  async findOne(id: number): Promise<ResponseStudentDto> {
    const student = await this.studentRepository.findOne({
      where: { id },
      relations: { prefix: true, gender: true, gradeLevel: true },
    });

    if (!student) {
      throw new NotFoundException(`Student with id ${id} not found`);
    }

    return this.mapper.map(student, Student, ResponseStudentDto);
  }

  async update(
    id: number,
    updateStudentDto: UpdateStudentDto,
  ): Promise<ResponseStudentDto> {
    if (!(await checkExists(this.studentRepository, id))) {
      throw new NotFoundException(`Student with id ${id} not found`);
    }

    await this.studentRepository.update(id, updateStudentDto);
    return this.findOne(id);
  }

  async remove(id: number) {
    if (!(await checkExists(this.studentRepository, id))) {
      throw new NotFoundException(`Student with id ${id} not found`);
    }

    return this.studentRepository.softDelete(id);
  }
}
