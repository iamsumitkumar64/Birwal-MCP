import { Module } from '@nestjs/common';
import { DeleteTodoController } from './delete-todo.controller.js';
import { DeleteTodoHandler } from './delete-todo.handler.js';

@Module({
  controllers: [DeleteTodoController],
  providers: [DeleteTodoHandler],
})
export class DeleteTodoModule {}
