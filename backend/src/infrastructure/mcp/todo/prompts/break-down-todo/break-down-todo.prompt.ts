import { Injectable } from '@nestjs/common';
import { Prompt } from '@nestjs/mcp';
import * as z from 'zod';
import { GetTodosHandler } from '../../../../../feature/todo/get-todos/get-todos.handler.js';

@Injectable()
export class BreakDownTodoPrompt {
  constructor(private readonly getTodosHandler: GetTodosHandler) {}

  @Prompt({
    name: 'break_down_todo',
    title: 'Break Down Todo',
    description: 'Break a specific todo into smaller, actionable subtasks',
    argsSchema: z.object({
      id: z.string().min(1).describe('Todo ID to break down'),
    }),
  })
  breakDownTodo(args: { id: string }) {
    const todo = this.getTodosHandler.handleById(args.id);

    return [
      `Please break down the following todo into small, actionable subtasks:`,
      `ID: ${todo.id}`,
      `Title: ${todo.title}`,
      `Description: ${todo.description || 'No description provided'}`,
      `Status: ${todo.completed ? 'Completed' : 'Pending'}`,
    ].join('\n');
  }
}
