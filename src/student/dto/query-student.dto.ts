import { Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, IsString } from 'class-validator';
import { PaginationDto } from '../../common/dto/pagination.dto';

export class QueryStudentDto extends PaginationDto {
  @IsOptional()
  @IsString()
  studentCode?: string;

  /** ค้นหาจากชื่อหรือนามสกุล (OR) */
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  firstName?: string;

  @IsOptional()
  @IsString()
  lastName?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  genderId?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  gradeLevelId?: number;

  @IsOptional()
  @IsIn(['studentCode', 'name', 'gender', 'birthDate', 'gradeLevel'])
  sortBy?: 'studentCode' | 'name' | 'gender' | 'birthDate' | 'gradeLevel';

  @IsOptional()
  @IsIn(['asc', 'desc'])
  order?: 'asc' | 'desc';
}
