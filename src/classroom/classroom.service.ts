import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateClassroomDto } from './dto/create-classroom.dto';
import { UpdateClassroomDto } from './dto/update-classroom.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Classroom } from './entities/classroom.entity';
import {
  DataSource,
  FindOptionsOrder,
  FindOptionsWhere,
  Like,
  Repository,
} from 'typeorm';
import { InjectMapper } from '@automapper/nestjs';
import type { Mapper } from '@automapper/core';
import { ResponseMasterDataDto } from '../master-data/dto/response-master-data.dto';
import { ResponseClassroomDto } from './dto/response-classroom.dto';
import { PaginatedResponseDto } from '../common/dto/pagination.dto';
import { QueryClassroomDto } from './dto/query-classroom.dto';
import checkExists from 'src/utils/sqlUtils';
import { Student } from 'src/student/entities/student.entity';
import { ResponseClassroomStudentDto } from './dto/response-classroom-student.dto';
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
    private readonly dataSource: DataSource,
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

  async findStudents(
    classroomId: number,
  ): Promise<ResponseClassroomStudentDto> {
    if (!(await this.classroomRepository.existsBy({ id: classroomId }))) {
      throw new NotFoundException(`Classroom with id ${classroomId} not found`);
    }
    const rows = await this.classroomStudentRepository.find({
      where: { classroomId },
      relations: { student: { prefix: true } },
      order: { student: { firstName: 'ASC', lastName: 'ASC' } },
    });
    return {
      classroomId,
      students: rows.map((r) => ({
        id: r.student.id,
        name: `${r.student.prefix?.name ?? ''}${r.student.firstName} ${r.student.lastName}`,
      })),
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

    return this.dataSource.transaction(async (manager) => {
      await manager.softDelete(ClassroomStudent, { classroomId: id });
      return manager.softDelete(Classroom, id);
    });
  }

  async findAvailableStudents(
    classroomId: number,
  ): Promise<ResponseMasterDataDto[]> {
    const classroom = await this.classroomRepository.findOneBy({
      id: classroomId,
    });
    if (!classroom) {
      throw new NotFoundException(`Classroom with id ${classroomId} not found`);
    }

    // เฉพาะนักเรียนระดับชั้นเดียวกับห้อง และยังไม่มีห้องในปีการศึกษานั้น
    const rows = await this.studentRepository
      .createQueryBuilder('s')
      .leftJoinAndSelect('s.prefix', 'p')
      .where('s.gradeLevelId = :gradeLevelId', {
        gradeLevelId: classroom.gradeLevelId,
      })
      .andWhere((qb) => {
        const sub = qb
          .subQuery()
          .select('cs.studentId')
          .from(ClassroomStudent, 'cs')
          .where('cs.academicYear = :academicYear')
          .getQuery();
        return `s.id NOT IN ${sub}`;
      })
      .setParameter('academicYear', classroom.academicYear)
      .orderBy('s.firstName', 'ASC')
      .addOrderBy('s.lastName', 'ASC')
      .getMany();

    return rows.map((r) => ({
      id: r.id,
      prefixName: r.prefix?.name ?? '',
      firstName: r.firstName,
      lastName: r.lastName,
    }));
  }

  async addStudentToClassroom(classroomId: number, studentId: number) {
    const classroom = await this.classroomRepository.findOneBy({
      id: classroomId,
    });
    if (!classroom) {
      throw new NotFoundException(`Classroom with id ${classroomId} not found`);
    }
    const student = await this.studentRepository.findOneBy({ id: studentId });
    if (!student) {
      throw new NotFoundException(`Student with id ${studentId} not found`);
    }
    if (student.gradeLevelId !== classroom.gradeLevelId) {
      throw new BadRequestException(
        `Student ${studentId} grade level does not match classroom ${classroomId}`,
      );
    }

    const academicYear = classroom.academicYear;
    const existing = await this.classroomStudentRepository.findOneBy({
      studentId,
      academicYear,
    });
    if (existing) {
      throw new ConflictException(
        existing.classroomId === classroomId
          ? `Student ${studentId} is already in classroom ${classroomId}`
          : `Student ${studentId} is already in another classroom in academic year ${academicYear}`,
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
