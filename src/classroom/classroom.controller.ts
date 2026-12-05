import { Controller, Get, Post, Body, Patch, Param, Delete, Query, ParseIntPipe } from '@nestjs/common';
import { QueryClassroomDto } from './dto/query-classroom.dto';
import { ClassroomService } from './classroom.service';
import { CreateClassroomDto } from './dto/create-classroom.dto';
import { UpdateClassroomDto } from './dto/update-classroom.dto';
import { ClassRoomStudentDto } from './dto/classroom-student.dto';




@Controller({ path: 'classroom', version: '1' })
export class ClassroomController {
  constructor(private readonly classroomService: ClassroomService) {}

  @Post()
  create(@Body() createClassroomDto: CreateClassroomDto) {
    return this.classroomService.create(createClassroomDto);
  }

  @Get()
  findAll(@Query() query: QueryClassroomDto) {
    return this.classroomService.findAll(query);
  }

  @Get(':classroomId/student')
  findStudents(@Param('classroomId', ParseIntPipe) classroomId: number) {
    return this.classroomService.findStudents(classroomId);
  }

  @Get(':classroomId/available-students')
  findAvailableStudents(@Param('classroomId', ParseIntPipe) classroomId: number) {
    return this.classroomService.findAvailableStudents(classroomId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.classroomService.findOne(+id);
  }


  @Post(':classroomId/add-student/')
  addStudentToClassroom(
    @Param('classroomId', ParseIntPipe) classroomId: number,
    @Body() dto:ClassRoomStudentDto
  ) {
    return this.classroomService.addStudentToClassroom(classroomId, dto?.studentId);
  }


  @Post(':classroomId/remove-student/')
  deleteStudentFromClassroom(
    @Param('classroomId', ParseIntPipe) classroomId: number,
    @Body() dto:ClassRoomStudentDto
  ) {
    return this.classroomService.removeStudentFromClassroom(classroomId, dto?.studentId);
  }


  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() updateClassroomDto: UpdateClassroomDto) {
    return this.classroomService.update(id, updateClassroomDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.classroomService.remove(id);
  }
}
