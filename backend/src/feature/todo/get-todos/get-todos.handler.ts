import { Injectable } from '@nestjs/common';
import { TodoRepository } from '../../../infrastructure/repository/todo-repository/todo-repository.js';
import { TodoNotFoundException } from '../../../domain/todo/exception/todo-not-found.exception.js';
import { Todo } from '../../../domain/todo/todo.entity.js';

@Injectable()
export class GetTodosHandler {
  constructor(private readonly todoRepository: TodoRepository) {}

  handle(): Todo[] {
    return this.todoRepository.findAll();
  }

  handleById(id: string): Todo {
    const todo = this.todoRepository.findById(id);
    if (!todo) {
      throw new TodoNotFoundException(id);
    }
    return todo;
  }
}
