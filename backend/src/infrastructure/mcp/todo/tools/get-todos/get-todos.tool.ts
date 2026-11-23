import { Injectable } from '@nestjs/common';
import { Tool } from '@nestjs/mcp';
import { GetTodosHandler } from '../../../../../feature/todo/get-todos/get-todos.handler.js';
import * as z from 'zod';

@Injectable()
export class GetTodosTool {
  constructor(private readonly getTodosHandler: GetTodosHandler) {}

  @Tool({
    name: 'get_todos',
    description: 'Get all todos from the list',
    inputSchema: z.object({}),
  })
  getTodos() {
    return this.getTodosHandler.handle();
  }

  @Tool({
    name: 'get_todo_by_id',
    description: 'Get a single todo by its ID',
    inputSchema: z.object({
      id: z.string().min(1).describe('Todo ID to retrieve'),
    }),
  })
  getTodoById(body: { id: string }) {
    return this.getTodosHandler.handleById(body.id);
  }
}
