import { Injectable } from "@nestjs/common";
import { Tool } from '@nestjs/mcp';
import { CreateTodoHandler } from "../../../../../feature/todo/create-todo/create-todo.handler.js";
import * as z from 'zod'; 

@Injectable()
export class CreateTodoTool {
  constructor(private readonly createTodoHandler: CreateTodoHandler) {}

   @Tool({
    name: 'create_todo',
    description: 'Create a new todo with a title',
    inputSchema: z.object({
      title: z.string().min(1).describe('Todo title'),
      description: z.string().optional().describe('Todo description'),
    }),
  })
  createTodo(body: { title: string,description?: string }) {
    return this.createTodoHandler.handle(body);
  }
}