import { Injectable } from '@nestjs/common';
import { Prompt } from '@nestjs/mcp';
import * as z from 'zod';
import { GetTodosHandler } from '../../../../../feature/todo/get-todos/get-todos.handler.js';

@Injectable()
export class SummarizeTodosPrompt {
  constructor(private readonly getTodosHandler: GetTodosHandler) {}

  @Prompt({
    name: 'summarize_todos',
    title: 'Summarize Todos',
    description: 'Generate a status summary of completed and pending todos',
    argsSchema: z.object({
      includeCompleted: z
        .enum(['true', 'false'])
        .optional()
        .describe('Whether to include completed todos ("true" or "false")'),
    }),
  })
  summarizeTodos(args: { includeCompleted?: 'true' | 'false' }) {
    const todos = this.getTodosHandler.handle();
    const includeCompleted = args.includeCompleted !== 'false';
    const filteredTodos = includeCompleted
      ? todos
      : todos.filter((todo) => !todo.completed);

    if (filteredTodos.length === 0) {
      return 'There are no matching todos to summarize.';
    }

    const todoList = filteredTodos
      .map(
        (todo) =>
          `- [${todo.completed ? 'x' : ' '}] (${todo.id}) ${todo.title}${todo.description ? ` — ${todo.description}` : ''}`,
      )
      .join('\n');

    return `Please provide a concise status summary for the following todos:\n\n${todoList}`;
  }
}
