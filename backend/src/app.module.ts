import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { TodoModule } from './feature/todo/todo.module.js';
import { TodoRepositoryModule } from './infrastructure/repository/todo-repository/todo-repository.module.js';
import { TodoMcpModule } from './infrastructure/mcp/todo/todo-mcp.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TodoRepositoryModule,
    TodoModule,
    TodoMcpModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
