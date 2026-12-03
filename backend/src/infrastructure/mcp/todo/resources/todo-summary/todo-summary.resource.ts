import { Injectable } from '@nestjs/common';
import { Resource } from '@nestjs/mcp';
import { GetTodosHandler } from '../../../../../feature/todo/get-todos/get-todos.handler.js';

@Injectable()
export class TodoSummaryResource {
  constructor(private readonly getTodosHandler: GetTodosHandler) {}

  @Resource({
    uri: 'todo://summary',
    name: 'todo_summary',
    title: 'Todo Summary',
    description: 'Summary counts of total, completed, and pending todos',
    mimeType: 'application/json',
  })
  getTodoSummary() {
    const todos = this.getTodosHandler.handle();
    const completed = todos.filter((todo) => todo.completed).length;
    const total = todos.length;

    return {
      total,
      completed,
      pending: total - completed,
    };
  }
}
