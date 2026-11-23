import { Injectable } from '@nestjs/common';
import { Tool } from '@nestjs/mcp';
import { UpdateTodoHandler } from '../../../../../feature/todo/update-todo/update-todo.handler.js';
import * as z from 'zod';

@Injectable()
export class UpdateTodoTool {
  constructor(private readonly updateTodoHandler: UpdateTodoHandler) {}

  @Tool({
    name: 'update_todo',
    description: 'Update an existing todo by its ID',
    inputSchema: z.object({
      id: z.string().min(1).describe('Todo ID to update'),
      title: z.string().min(1).optional().describe('Updated title'),
      description: z.string().optional().describe('Updated description'),
      completed: z.boolean().optional().describe('Updated completion status'),
    }),
  })
  updateTodo(body: {
    id: string;
    title?: string;
    description?: string;
    completed?: boolean;
  }) {
    const { id, ...dto } = body;
    return this.updateTodoHandler.handle(id, dto);
  }
}
