import { Body, Controller, Post } from '@nestjs/common';
import { CreateTodoHandler } from './create-todo.handler.js';
import { CreateTodoDto } from './create-todo.dto.js';

@Controller('todos')
export class CreateTodoController {
  constructor(private readonly createTodoHandler: CreateTodoHandler) {}

  @Post()
  createTodo(@Body() body: CreateTodoDto) {
    const todo = this.createTodoHandler.handle(body);
    return {
      message: 'Todo created successfully',
      data: todo,
    };
  }
}
