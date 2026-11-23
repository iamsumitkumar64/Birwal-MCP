import { Module } from '@nestjs/common';
import { GetTodosController } from './get-todos.controller.js';
import { GetTodosHandler } from './get-todos.handler.js';

@Module({
  controllers: [GetTodosController],
  providers: [GetTodosHandler],
})
export class GetTodosModule {}
