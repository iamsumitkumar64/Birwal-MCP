import { Body, Controller, Param, Patch } from '@nestjs/common';
import { UpdateTodoHandler } from './update-todo.handler.js';
import { UpdateTodoDto } from './update-todo.dto.js';

@Controller('todos')
export class UpdateTodoController {
  constructor(private readonly updateTodoHandler: UpdateTodoHandler) {}

  @Patch(':id')
  updateTodo(@Param('id') id: string, @Body() body: UpdateTodoDto) {
    const todo = this.updateTodoHandler.handle(id, body);
    return {
      message: 'Todo updated successfully',
      data: todo,
    };
  }
}
