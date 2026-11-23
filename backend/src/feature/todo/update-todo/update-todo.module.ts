import { Module } from '@nestjs/common';
import { UpdateTodoController } from './update-todo.controller.js';
import { UpdateTodoHandler } from './update-todo.handler.js';

@Module({
  controllers: [UpdateTodoController],
  providers: [UpdateTodoHandler],
})
export class UpdateTodoModule {}
