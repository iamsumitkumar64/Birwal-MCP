import { Injectable } from '@nestjs/common';
import { Tool } from '@nestjs/mcp';
import { DeleteTodoHandler } from '../../../../../feature/todo/delete-todo/delete-todo.handler.js';
import * as z from 'zod';

@Injectable()
export class DeleteTodoTool {
  constructor(private readonly deleteTodoHandler: DeleteTodoHandler) {}

  @Tool({
    name: 'delete_todo',
    description: 'Delete a todo by its ID',
    inputSchema: z.object({
      id: z.string().min(1).describe('Todo ID to delete'),
    }),
  })
  deleteTodo(body: { id: string }) {
    this.deleteTodoHandler.handle(body.id);
    return {
      success: true,
      message: `Todo with ID "${body.id}" deleted successfully`,
    };
  }
}
