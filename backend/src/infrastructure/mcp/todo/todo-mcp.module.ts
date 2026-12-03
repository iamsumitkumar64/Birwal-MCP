import { Module } from '@nestjs/common';
import { McpModule } from '@nestjs/mcp';
import { CreateTodoTool } from './tools/create-todo/create-todo.tool.js';
import { DeleteTodoTool } from './tools/delete-todo/delete-todo.tool.js';
import { GetTodosTool } from './tools/get-todos/get-todos.tool.js';
import { UpdateTodoTool } from './tools/update-todo/update-todo.tool.js';
import { GetTodosResource } from './resources/get-todos/get-todos.resource.js';
import { TodoSummaryResource } from './resources/todo-summary/todo-summary.resource.js';
import { BreakDownTodoPrompt } from './prompts/break-down-todo/break-down-todo.prompt.js';
import { PrioritizeTodosPrompt } from './prompts/prioritize-todos/prioritize-todos.prompt.js';
import { SummarizeTodosPrompt } from './prompts/summarize-todos/summarize-todos.prompt.js';
import { CreateTodoHandler } from '../../../feature/todo/create-todo/create-todo.handler.js';
import { DeleteTodoHandler } from '../../../feature/todo/delete-todo/delete-todo.handler.js';
import { GetTodosHandler } from '../../../feature/todo/get-todos/get-todos.handler.js';
import { UpdateTodoHandler } from '../../../feature/todo/update-todo/update-todo.handler.js';

@Module({
  imports: [
    McpModule.forRoot({
      name: 'todo-mcp-server',
      version: '1.0.0',
      instructions: 'Use these tools, resources, and prompts to manage user todos.',
      path:'mcp/todo'     
    }),
  ],
  providers: [
    // Feature handlers needed by the MCP tools
    CreateTodoHandler,
    DeleteTodoHandler,
    GetTodosHandler,
    UpdateTodoHandler,

    // MCP Tools
    CreateTodoTool,
    DeleteTodoTool,
    GetTodosTool,
    UpdateTodoTool,

    // MCP Resources
    GetTodosResource,
    TodoSummaryResource,

    // MCP Prompts
    BreakDownTodoPrompt,
    PrioritizeTodosPrompt,
    SummarizeTodosPrompt,
  ],
  exports: [
    CreateTodoTool,
    DeleteTodoTool,
    GetTodosTool,
    UpdateTodoTool,
    GetTodosResource,
    TodoSummaryResource,
    BreakDownTodoPrompt,
    PrioritizeTodosPrompt,
    SummarizeTodosPrompt,
  ],
})

export class TodoMcpModule {}