import { Module } from '@nestjs/common';
import { CreateTodoController } from './create-todo.controller.js';
import { CreateTodoHandler } from './create-todo.handler.js';

@Module({
  controllers: [CreateTodoController],
  providers: [CreateTodoHandler],
})
export class CreateTodoModule {}
