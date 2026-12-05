import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateClassroomDto } from './dto/create-classroom.dto';
import { UpdateClassroomDto } from './dto/update-classroom.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Classroom } from './entities/classroom.entity';
import { FindOptionsOrder, FindOptionsWhere, Like, Repository } from 'typeorm';
import { InjectMapper } from '@automapper/nestjs';
import type { Mapper } from '@automapper/core';
import { ResponseClassroomDto } from './dto/response-classroom.dto';
import { PaginatedResponseDto } from '../common/dto/pagination.dto';
import { QueryClassroomDto } from './dto/query-classroom.dto';
import checkExists from 'src/utils/sqlUtils';
import { Student } from 'src/student/entities/student.entity';
import { ClassroomStudent } from './entities/classroom-students.entity';

@Injectable()
export class ClassroomService {
  constructor(
    @InjectRepository(Classroom)
    private classroomRepository: Repository<Classroom>,
    @InjectRepository(Student)
    private studentRepository: Repository<Student>,
    @InjectRepository(ClassroomStudent)
    private classroomStudentRepository: Repository<ClassroomStudent>,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  async create(
    createClassroomDto: CreateClassroomDto,
  ): Promise<ResponseClassroomDto> {
    try {
      if (
        await this.classroomRepository.existsBy({
          roomNo: createClassroomDto.roomNo,
          academicYear: createClassroomDto.academicYear,
        })
      ) {
        throw new ConflictException(
          `Room ${createClassroomDto.roomNo} in academic year ${createClassroomDto.academicYear} already exists`,
        );
      }
      const classroom =
        await this.classroomRepository.create(createClassroomDto);
      const saved = await this.classroomRepository.save(classroom);
      return this.findOne(saved.id);
    } catch (error) {
      throw error;
    }
  }

  async findAll({
    page,
    limit,
    roomNumber,
    roomName,
    homeroomTeacher,
    sortBy,
    order,
  }: QueryClassroomDto): Promise<PaginatedResponseDto<ResponseClassroomDto>> {
    const where: FindOptionsWhere<Classroom> = {};
    if (roomNumber !== undefined) where.roomNo = roomNumber;
    if (roomName) where.roomName = Like(`%${roomName}%`);
    if (homeroomTeacher !== undefined)
      where.homeroomTeacherId = homeroomTeacher;

    const direction = order === 'desc' ? 'DESC' : 'ASC';
    const orderBy: FindOptionsOrder<Classroom> = !sortBy
      ? { createdAt: 'DESC' }
      : sortBy === 'roomNumber'
        ? { roomNo: direction }
        : sortBy === 'homeroomTeacher'
          ? { teacher: { firstName: direction, lastName: direction } }
          : { [sortBy]: direction };

    const [rows, total] = await this.classroomRepository.findAndCount({
      where,
      relations: { teacher: { prefix: true } },
      skip: (page - 1) * limit,
      take: limit,
      order: orderBy,
    });

    return {
      data: this.mapper.mapArray(rows, Classroom, ResponseClassroomDto),
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        count: rows.length,
      },
    };
  }

  async findOne(id: number): Promise<ResponseClassroomDto> {
    const respone = await this.classroomRepository.findOne({
      where: { id },
      relations: { teacher: { prefix: true } },
    });

    if (!respone) {
      throw new NotFoundException(`Classroom with id ${id} not found`);
    }

    return this.mapper.map(respone, Classroom, ResponseClassroomDto);
  }

  async update(
    id: number,
    updateClassroomDto: UpdateClassroomDto,
  ): Promise<ResponseClassroomDto> {
    if (!(await checkExists(this.classroomRepository, id))) {
      throw new NotFoundException(`Classroom with id ${id} not found`);
    }

    try {
      await this.classroomRepository.update(id, updateClassroomDto);
    } catch (error) {
      throw error;
    }

    const updated = await this.classroomRepository.findOne({
      where: { id },
      relations: { teacher: { prefix: true } },
    });

    return this.mapper.map(updated!, Classroom, ResponseClassroomDto);
  }

  async remove(id: number) {
    if (!(await checkExists(this.classroomRepository, id))) {
      throw new NotFoundException(`Classroom with id ${id} not found`);
    }

    // return this.classroomRepository.delete(id);
    return this.classroomRepository.softDelete(id);
  }

  async addStudentToClassroom(classroomId: number, studentId: number) {
    const classroom = await this.classroomRepository.findOneBy({
      id: classroomId,
    });
    if (!classroom) {
      throw new NotFoundException(`Classroom with id ${classroomId} not found`);
    }
    if (!(await checkExists(this.studentRepository, studentId))) {
      throw new NotFoundException(`Student with id ${studentId} not found`);
    }

    const academicYear = classroom.academicYear;
    const duplicated = await this.classroomStudentRepository.existsBy({
      classroomId,
      studentId,
      academicYear,
    });
    if (duplicated) {
      throw new ConflictException(
        `Student ${studentId} is already in classroom ${classroomId}`,
      );
    }

    return this.classroomStudentRepository.save(
      this.classroomStudentRepository.create({
        classroomId,
        studentId,
        academicYear,
      }),
    );
  }

  async removeStudentFromClassroom(classroomId: number, studentId: number) {
    const record = await this.classroomStudentRepository.findOneBy({
      classroomId,
      studentId,
    });
    if (!record) {
      throw new NotFoundException(
        `Student ${studentId} is not in classroom ${classroomId}`,
      );
    }
    return this.classroomStudentRepository.softDelete(record.id);
  }
}
