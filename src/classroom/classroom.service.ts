import { Injectable } from '@nestjs/common';
import { CreateClassroomDto } from './dto/create-classroom.dto';
import { UpdateClassroomDto } from './dto/update-classroom.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Classroom } from './entities/classroom.entity';
import { Repository } from 'typeorm';
import { InjectMapper } from '@automapper/nestjs';
import type { Mapper } from '@automapper/core';
import { ResponseClassroomDto } from './dto/response-classroom.dto';
import { PaginatedResponseDto, PaginationDto } from '../common/dto/pagination.dto';

@Injectable()
export class ClassroomService {

  constructor(
    @InjectRepository(Classroom) private classroomRepository: Repository<Classroom>,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}


  create(createClassroomDto: CreateClassroomDto) {
    return 'This action adds a new classroom';
  }

  async findAll({
    page,
    limit,
  }: PaginationDto): Promise<PaginatedResponseDto<ResponseClassroomDto>> {
    const [rows, total] = await this.classroomRepository.findAndCount({
      // where:{},
      relations: { teacher: true },
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
    });

    return {
      data: this.mapper.mapArray(rows, Classroom, ResponseClassroomDto),
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) , count: rows.length },
    };
  }

   findOne(id: number): Promise<Classroom | null> {
    return this.classroomRepository.findOneBy({ id });
  }

  update(id: number, updateClassroomDto: UpdateClassroomDto) {
    return `This action updates a #${id} classroom`;
  }

  remove(id: number) {
    return `This action removes a #${id} classroom`;
  }
}
