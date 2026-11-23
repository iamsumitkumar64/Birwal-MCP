import { Injectable } from '@nestjs/common';
import { TodoRepository } from '../../../infrastructure/repository/todo-repository/todo-repository.js';
import { CreateTodoDto } from './create-todo.dto.js';
import { Todo } from '../../../domain/todo/todo.entity.js';

@Injectable()
export class CreateTodoHandler {
  constructor(private readonly todoRepository: TodoRepository) {}

  handle(dto: CreateTodoDto): Todo {
    return this.todoRepository.create(dto);
  }
}
