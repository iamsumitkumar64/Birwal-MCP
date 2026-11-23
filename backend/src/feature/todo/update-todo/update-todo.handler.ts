import { Injectable } from '@nestjs/common';
import { TodoRepository } from '../../../infrastructure/repository/todo-repository/todo-repository.js';
import { TodoNotFoundException } from '../../../domain/todo/exception/todo-not-found.exception.js';
import { UpdateTodoDto } from './update-todo.dto.js';
import { Todo } from '../../../domain/todo/todo.entity.js';

@Injectable()
export class UpdateTodoHandler {
  constructor(private readonly todoRepository: TodoRepository) {}

  handle(id: string, dto: UpdateTodoDto): Todo {
    const updated = this.todoRepository.update(id, dto);
    if (!updated) {
      throw new TodoNotFoundException(id);
    }
    return updated;
  }
}
