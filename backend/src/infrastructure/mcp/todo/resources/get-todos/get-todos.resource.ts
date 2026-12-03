import { Injectable } from '@nestjs/common';
import { Resource, ResourceTemplate } from '@nestjs/mcp';
import { GetTodosHandler } from '../../../../../feature/todo/get-todos/get-todos.handler.js';

@Injectable()
export class GetTodosResource {
  constructor(private readonly getTodosHandler: GetTodosHandler) {}

  @Resource({
    uri: 'todo://todos',
    name: 'todos',
    title: 'All Todos',
    description: 'List of all todos',
    mimeType: 'application/json',
  })
  getTodos() {
    return this.getTodosHandler.handle();
  }

  @ResourceTemplate({
    uriTemplate: 'todo://todos/{id}',
    name: 'todo_by_id',
    title: 'Todo by ID',
    description: 'Get a single todo by its ID',
    mimeType: 'application/json',
  })
  getTodoById({ id }: { id: string }) {
    return this.getTodosHandler.handleById(id);
  }
}
