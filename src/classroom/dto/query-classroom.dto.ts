import { Type } from 'class-transformer';
import { IsInt, IsOptional, IsString } from 'class-validator';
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
}
