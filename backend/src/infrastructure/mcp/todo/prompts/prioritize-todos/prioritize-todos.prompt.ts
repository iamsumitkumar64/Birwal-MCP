import { Injectable } from '@nestjs/common';
import { Prompt } from '@nestjs/mcp';
import * as z from 'zod';
import { GetTodosHandler } from '../../../../../feature/todo/get-todos/get-todos.handler.js';

@Injectable()
export class PrioritizeTodosPrompt {
  constructor(private readonly getTodosHandler: GetTodosHandler) {}

  @Prompt({
    name: 'prioritize_todos',
    title: 'Prioritize Todos',
    description: 'Analyze current todos and suggest a prioritized action plan',
    argsSchema: z.object({
      focus: z
        .string()
        .optional()
        .describe('Optional focus area or goal (e.g., "urgent", "quick wins")'),
    }),
  })
  prioritizeTodos(args: { focus?: string }) {
    const todos = this.getTodosHandler.handle();
    const pendingTodos = todos.filter((todo) => !todo.completed);
    const focusInstruction = args.focus
      ? `\nPrioritization focus: ${args.focus}`
      : '';

    if (pendingTodos.length === 0) {
      return 'All todos are currently completed. Congratulate the user and ask if they would like to add any new todos.';
    }

    const todoList = pendingTodos
      .map(
        (todo) =>
          `- [${todo.id}] ${todo.title}${todo.description ? `: ${todo.description}` : ''}`,
      )
      .join('\n');

    return `Please analyze the following pending todos and suggest a prioritized action plan with brief reasoning:${focusInstruction}\n\n${todoList}`;
  }
}
