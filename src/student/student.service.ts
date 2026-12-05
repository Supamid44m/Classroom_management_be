import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Student } from './entities/student.entity';
import { Classroom } from '../classroom/entities/classroom.entity';
import { ClassroomStudent } from '../classroom/entities/classroom-students.entity';
import { academicYearNumber } from '../utils/academicYear';
import { FindOptionsOrder, FindOptionsWhere, Like, Repository } from 'typeorm';
import checkExists from '../utils/sqlUtils';
import { QueryStudentDto } from './dto/query-student.dto';
import { ResponseStudentDto } from './dto/response-student.dto';
import { PaginatedResponseDto } from '../common/dto/pagination.dto';
import { InjectMapper } from '@automapper/nestjs';
import type { Mapper } from '@automapper/core';

@Injectable()
export class StudentService {
  constructor(
    @InjectRepository(Student) private studentRepository: Repository<Student>,
    @InjectRepository(Classroom)
    private classroomRepository: Repository<Classroom>,
    @InjectRepository(ClassroomStudent)
    private classroomStudentRepository: Repository<ClassroomStudent>,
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
    name,
    firstName,
    lastName,
    genderId,
    gradeLevelId,
    sortBy,
    order,
  }: QueryStudentDto): Promise<PaginatedResponseDto<ResponseStudentDto>> {
    const where: FindOptionsWhere<Student> = {};
    if (studentCode) where.studentCode = Like(`%${studentCode}%`);
    if (firstName) where.firstName = Like(`%${firstName}%`);
    if (lastName) where.lastName = Like(`%${lastName}%`);
    if (genderId !== undefined) where.genderId = genderId;
    if (gradeLevelId !== undefined) where.gradeLevelId = gradeLevelId;

    const whereClause: FindOptionsWhere<Student> | FindOptionsWhere<Student>[] =
      name
        ? [
            { ...where, firstName: Like(`%${name}%`) },
            { ...where, lastName: Like(`%${name}%`) },
          ]
        : where;

    const direction = order === 'desc' ? 'DESC' : 'ASC';
    const orderBy: FindOptionsOrder<Student> = !sortBy
      ? { createdAt: 'DESC' }
      : sortBy === 'name'
        ? { firstName: direction, lastName: direction }
        : sortBy === 'gender'
          ? { gender: { name: direction } }
          : sortBy === 'gradeLevel'
            ? { gradeLevel: { sortOrder: direction } }
            : { [sortBy]: direction };

    const [rows, total] = await this.studentRepository.findAndCount({
      where: whereClause,
      relations: { prefix: true, gender: true, gradeLevel: true },
      skip: (page - 1) * limit,
      take: limit,
      order: orderBy,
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

    if (updateStudentDto.gradeLevelId !== undefined) {
      const current = await this.studentRepository.findOneBy({ id });
      if (current && current.gradeLevelId !== updateStudentDto.gradeLevelId) {
        await this.assertGradeLevelChangeAllowed(
          id,
          updateStudentDto.gradeLevelId,
        );
      }
    }

    await this.studentRepository.update(id, updateStudentDto);
    return this.findOne(id);
  }


   /**
   * เปลี่ยนระดับชั้นไม่ได้ ถ้านักเรียนอยู่ในห้องของปีปัจจุบัน (ปีล่าสุดที่มีห้อง)
   * ที่ระดับชั้นไม่ตรงกับระดับชั้นใหม่ — ห้องปีเก่าเป็นประวัติ จึงไม่นับ
   */
  private async assertGradeLevelChangeAllowed(
    studentId: number,
    newGradeLevelId: number,
  ) {
    const years = await this.classroomRepository
      .createQueryBuilder('c')
      .select('DISTINCT c.academicYear', 'year')
      .getRawMany<{ year: string }>();
    if (years.length === 0) return;
    const latest = Math.max(...years.map((y) => academicYearNumber(y.year)));

    const enrollments = await this.classroomStudentRepository.find({
      where: { studentId },
      relations: { classroom: true },
    });
    const blocking = enrollments.find(
      (e) =>
        academicYearNumber(e.academicYear) === latest &&
        e.classroom.gradeLevelId !== newGradeLevelId,
    );
    if (blocking) {
      throw new ConflictException(
        `Student is in classroom ${blocking.classroom.roomName} (academic year ${blocking.academicYear}); remove the student from the classroom before changing grade level`,
      );
    }
  }


  async remove(id: number) {
    if (!(await checkExists(this.studentRepository, id))) {
      throw new NotFoundException(`Student with id ${id} not found`);
    }

    return this.studentRepository.softDelete(id);
  }
}
