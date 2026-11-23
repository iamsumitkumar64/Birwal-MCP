import { Controller, Get, Param } from '@nestjs/common';
import { GetTodosHandler } from './get-todos.handler.js';

@Controller('todos')
export class GetTodosController {
  constructor(private readonly getTodosHandler: GetTodosHandler) {}

  @Get()
  getTodos() {
    const todos = this.getTodosHandler.handle();
    return {
      message: 'Todos retrieved successfully',
      data: todos,
    };
  }

  @Get(':id')
  getTodoById(@Param('id') id: string) {
    const todo = this.getTodosHandler.handleById(id);
    return {
      message: 'Todo retrieved successfully',
      data: todo,
    };
  }
}
