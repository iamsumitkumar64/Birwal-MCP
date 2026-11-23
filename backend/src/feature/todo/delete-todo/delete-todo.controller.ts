import { Controller, Delete, Param } from '@nestjs/common';
import { DeleteTodoHandler } from './delete-todo.handler.js';

@Controller('todos')
export class DeleteTodoController {
  constructor(private readonly deleteTodoHandler: DeleteTodoHandler) {}

  @Delete(':id')
  deleteTodo(@Param('id') id: string) {
    this.deleteTodoHandler.handle(id);
    return {
      message: 'Todo deleted successfully',
    };
  }
}
