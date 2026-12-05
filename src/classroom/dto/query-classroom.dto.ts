import { Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, IsString } from 'class-validator';
import { PaginationDto } from '../../common/dto/pagination.dto';

export class QueryClassroomDto extends PaginationDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  roomNumber?: number;

  @IsOptional()
  @IsString()
  roomName?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  homeroomTeacher?: number;

  @IsOptional()
  @IsIn(['roomNumber', 'roomName', 'academicYear', 'homeroomTeacher'])
  sortBy?: 'roomNumber' | 'roomName' | 'academicYear' | 'homeroomTeacher';

  @IsOptional()
  @IsIn(['asc', 'desc'])
  order?: 'asc' | 'desc';
}
