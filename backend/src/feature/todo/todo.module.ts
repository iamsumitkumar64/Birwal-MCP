import { Module } from '@nestjs/common';
import { GetTodosModule } from './get-todos/get-todos.module.js';
import { CreateTodoModule } from './create-todo/create-todo.module.js';
import { UpdateTodoModule } from './update-todo/update-todo.module.js';
import { DeleteTodoModule } from './delete-todo/delete-todo.module.js';

@Module({
  imports: [
    GetTodosModule,
    CreateTodoModule,
    UpdateTodoModule,
    DeleteTodoModule,
  ],
})
export class TodoModule {}
