import { Injectable } from '@nestjs/common';
import { Todo } from '../../../domain/todo/todo.entity.js';

@Injectable()
export class TodoRepository {
  // In-memory hardcoded array of todos
  private todos: Todo[] = [
    {
      id: '1',
      title: 'Own MCP Environment',
      description: 'Configure and test the Model Context Protocol tools and environment',
      completed: true,
      createdAt: '2026-11-23T10:00:00.000Z',
      updatedAt: '2026-11-23T10:00:00.000Z',
    },
    {
      id: '2',
      title: 'Implement Todo Vertical Slices',
      description: 'Create slices for get-todos, create-todo, update-todo, and delete-todo',
      completed: true,
      createdAt: '2026-11-23T10:30:00.000Z',
      updatedAt: '2026-11-23T10:30:00.000Z',
    },
    {
      id: '3',
      title: 'Verify In-Memory API Endpoints',
      description: 'Verify all 4 CRUD API endpoints return expected responses',
      completed: false,
      createdAt: '2026-11-23T11:00:00.000Z',
      updatedAt: '2026-11-23T11:00:00.000Z',
    },
    {
      id: '4',
      title: 'Connect AI Agent to MCP Backend',
      description: 'Use the in-memory todo APIs with the agent workflow',
      completed: false,
      createdAt: '2026-11-23T11:30:00.000Z',
      updatedAt: '2026-11-23T11:30:00.000Z',
    },
  ];

  findAll(): Todo[] {
    return [...this.todos];
  }

  findById(id: string): Todo | undefined {
    return this.todos.find((todo) => todo.id === id);
  }

  create(data: { title: string; description?: string }): Todo {
    const newTodo: Todo = {
      id: String(Date.now()),
      title: data.title,
      description: data.description ?? '',
      completed: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.todos.push(newTodo);
    return newTodo;
  }

  update(id: string, data: { title?: string; description?: string; completed?: boolean }): Todo | undefined {
    const index = this.todos.findIndex((todo) => todo.id === id);
    if (index === -1) {
      return undefined;
    }

    const existing = this.todos[index];
    const updated: Todo = {
      ...existing,
      ...(data.title !== undefined && { title: data.title }),
      ...(data.description !== undefined && { description: data.description }),
      ...(data.completed !== undefined && { completed: data.completed }),
      updatedAt: new Date().toISOString(),
    };

    this.todos[index] = updated;
    return updated;
  }

  delete(id: string): boolean {
    const index = this.todos.findIndex((todo) => todo.id === id);
    if (index === -1) {
      return false;
    }
    this.todos.splice(index, 1);
    return true;
  }
}
