import { Injectable } from '@nestjs/common';
import { TodoRepository } from '../../../infrastructure/repository/todo-repository/todo-repository.js';
import { TodoNotFoundException } from '../../../domain/todo/exception/todo-not-found.exception.js';

@Injectable()
export class DeleteTodoHandler {
  constructor(private readonly todoRepository: TodoRepository) {}

  handle(id: string): void {
    const deleted = this.todoRepository.delete(id);
    if (!deleted) {
      throw new TodoNotFoundException(id);
    }
  }
}
