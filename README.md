# Birwal-MCP

A full-stack **Model Context Protocol (MCP)** demonstration project built with **NestJS** (`@nestjs/mcp`) for the MCP server/REST backend and **LangChain** (`@langchain/mcp-adapters` + Gemini) for the interactive AI agent client.

---

## 1. What is MCP?

The **Model Context Protocol (MCP)** is an open protocol that standardizes how AI applications (hosts, agents, and LLM clients) discover and interact with external context and capabilities exposed by servers.

An MCP server exposes three core primitives:

| Primitive | Purpose | Control Model | In This Project |
| :--- | :--- | :--- | :--- |
| **Tools** | Executable actions that read or mutate state | Model-controlled (called by the LLM) | `create_todo`, `get_todos`, `get_todo_by_id`, `update_todo`, `delete_todo` |
| **Resources** | Read-only data and context addressed by URI | Application/client-controlled | `todo://todos`, `todo://todos/{id}`, `todo://summary` |
| **Prompts** | Reusable, parameterized prompt templates | User/client-controlled | `prioritize_todos`, `summarize_todos`, `break_down_todo` |

---

## 2. Why MCP?

- **Standardized Interface:** Instead of writing custom HTTP/SDK glue code for every AI model or agent framework, any MCP-compatible client can connect to `/mcp/todo` and immediately discover tools, resources, and prompts.
- **Single Source of Truth:** In this codebase, MCP tools, resources, and prompts delegate directly to the same vertical-slice feature handlers (`CreateTodoHandler`, `GetTodosHandler`, `UpdateTodoHandler`, `DeleteTodoHandler`) used by the REST controllers. No business logic is duplicated.
- **Complete Agent Context:**
  - **Tools** let the agent perform CRUD operations.
  - **Resources** let clients inspect live todo state and summary metrics cleanly without side effects.
  - **Prompts** provide structured, repeatable workflows (prioritizing, summarizing, breaking down tasks) grounded in live data.

---

## 3. How MCP Works in This Project

### Project Structure

```text
Birwal-MCP/
├── instruction.txt                     # Quick setup, Docker, and cleanup commands
├── backend/                            # NestJS REST + MCP Server (port 8090)
│   └── src/
│       ├── domain/todo/                # Todo entity & domain exceptions
│       ├── feature/todo/               # Vertical slices (controllers, handlers, DTOs)
│       │   ├── create-todo/
│       │   ├── get-todos/
│       │   ├── update-todo/
│       │   └── delete-todo/
│       └── infrastructure/
│           ├── mcp/todo/               # MCP server module & primitives
│           │   ├── todo-mcp.module.ts
│           │   ├── tools/              # @Tool() providers
│           │   ├── resources/          # @Resource() & @ResourceTemplate() providers
│           │   └── prompts/            # @Prompt() providers
│           ├── repository/             # In-memory TodoRepository
│           └── security/               # Prompt injection & ID sanitization
└── todo-agent/                         # LangChain + Gemini MCP client CLI
    ├── ai.agent.ts
    └── security.ts                     # Input guard, output validation & tool protection
```

### Exposed MCP Capabilities (`http://localhost:8090/mcp/todo`)

#### Tools
- `get_todos` — Fetch all todos.
- `get_todo_by_id` — Fetch a single todo by `id`.
- `create_todo` — Create a new todo (`title`, optional `description`).
- `update_todo` — Update an existing todo (`id`, optional `title`, `description`, `completed`).
- `delete_todo` — Delete a todo by `id`.

#### Resources & Resource Templates
- `todo://todos` (`application/json`) — Returns all todos.
- `todo://todos/{id}` (`application/json`) — Resource template returning a single todo by ID (returns MCP resource-not-found error if missing).
- `todo://summary` (`application/json`) — Returns `{ total, completed, pending }` todo counts.

#### Prompts
- `prioritize_todos` (optional `focus`) — Generates a prioritization prompt from all currently pending todos.
- `summarize_todos` (optional `includeCompleted`: `'true' | 'false'`) — Generates a status summary prompt.
- `break_down_todo` (required `id`) — Generates a subtask breakdown prompt for a specific todo.

### REST API Endpoints (Same Backend)
- `GET /todos` — List all todos
- `GET /todos/:id` — Get a todo by ID
- `POST /todos` — Create a todo
- `PATCH /todos/:id` — Update a todo
- `DELETE /todos/:id` — Delete a todo

---

## 4. Execution & Workflow

### End-to-End Flow

```mermaid
sequenceDiagram
    actor User
    participant Agent as todo-agent (LangChain + Gemini)
    participant MCP as NestJS MCP Endpoint (/mcp/todo)
    participant Primitive as Tool / Resource / Prompt Provider
    participant Handler as Feature Handler (e.g. GetTodosHandler)
    participant Repo as TodoRepository (In-Memory)

    Agent->>MCP: POST /mcp/todo (tools/list, resources/list, prompts/list)
    MCP-->>Agent: Registered capabilities & Zod JSON schemas

    User->>Agent: Natural language request (e.g. "Show pending todos")
    Agent->>Agent: Gemini selects MCP tool / resource / prompt
    Agent->>MCP: JSON-RPC 2.0 request (tools/call, resources/read, prompts/get)
    MCP->>Primitive: Validate input/args via Zod & invoke decorated method
    Primitive->>Handler: Delegate domain operation
    Handler->>Repo: Read or mutate todo state
    Repo-->>Handler: Todo / Todo[]
    Handler-->>Primitive: Result (or TodoNotFoundException -> MCP error)
    Primitive-->>MCP: Normalized MCP result
    MCP-->>Agent: JSON-RPC / SSE response
    Agent-->>User: Final natural-language response
```

### Step-by-Step Execution
1. **Server Startup (`backend/src/main.ts`):** NestJS boots `AppModule`, configures CORS, global `ValidationPipe`, and `CommonExceptionFilter`, and listens on `PORT` (default `8090`).
2. **MCP Registration (`TodoMcpModule`):** `McpModule.forRoot` exposes the Streamable HTTP endpoint at `/mcp/todo` and discovers all `@Tool()`, `@Resource()`, `@ResourceTemplate()`, and `@Prompt()` providers.
3. **Agent Startup (`todo-agent/ai.agent.ts`):** `MCPAdapter` connects to `MCP_SERVER_URL` (`http://localhost:8090/mcp/todo`), fetches available tools, binds them to `ChatGoogleGenerativeAI`, and starts an interactive CLI loop.
4. **Request Handling:** Each MCP JSON-RPC request (`tools/call`, `resources/read`, `prompts/get`) is validated against its Zod schema, routed through the provider to the corresponding feature handler, and answered in MCP format.

---

## 5. Setup & Running

### Prerequisites
- **Node.js** (v24+ recommended) and **npm**
- **Docker & Docker Compose** (optional, for containerized backend)
- A **Gemini API Key** (for `todo-agent`)

### 1. Environment & Dependencies Setup
From the repository root (see `instruction.txt`):

```bash
# Backend environment and dependencies
cp backend/.env.example backend/.env
(cd backend && npm ci)

# Agent environment and dependencies
cp todo-agent/.env.example todo-agent/.env
(cd todo-agent && npm ci)
```

Edit `todo-agent/.env` and set your `GEMINI_API_KEY`:
```env
MCP_SERVER_URL=http://localhost:8090/mcp/todo
GEMINI_API_KEY=your_gemini_api_key_here
MODEL_NAME=gemini-2.5-flash
```

### 2. Run Locally (Without Docker)

Start the backend (Terminal 1):
```bash
cd backend
npm run start:dev
```
The server runs at `http://localhost:8090` and the MCP endpoint is at `http://localhost:8090/mcp/todo`.

Start the AI agent (Terminal 2):
```bash
cd todo-agent
npm start
```
Type requests in the CLI (e.g., `"List all todos"`, `"Create a todo to write docs"`), or type `exit` to quit.

### 3. Run Backend with Docker

Run from inside the `backend/` directory (see `instruction.txt`):

- **Development stage** (hot-reload with volume mount):
  ```bash
  cd backend
  docker compose --env-file .env -f docker-compose.yml -f docker-compose.dev.yml up --build
  ```

- **Production stage**:
  ```bash
  cd backend
  docker compose --env-file .env -f docker-compose.yml -f docker-compose.prod.yml up --build
  ```

- **Docker cleanup** (prune containers, volumes, build cache, and unused images):
  ```bash
  docker container prune -f && docker volume prune -f && docker builder prune -f --all && docker buildx history rm --all && docker system prune -f
  ```

### 4. Testing, Linting & Building

From `backend/`:
```bash
npm test          # Run unit & MCP integration tests (Vitest)
npm run test:e2e  # Run end-to-end tests
npm run lint      # Run oxlint type-aware checks
npm run build     # Compile NestJS build
```

---

## 6. Security & Working Demo

The project includes a lightweight security layer across both `todo-agent` (`todo-agent/security.ts`) and `backend` (`backend/src/infrastructure/security/security-sanitizer.ts`):

- **Prompt Injection Protection:** `guardInput` checks user requests for injection/override patterns and wraps input in `<user_request>` tags; the backend sanitizes todo fields and wraps prompt template data in `<untrusted_todo_data>` tags.
- **Valid LLM Output:** `validateOutput` validates non-empty, length-bounded responses with Zod and blocks leaked API keys, returning a safe fallback message when validation fails.
- **Protected Tools:** `protectTools` allowlists only the 5 todo tools and requires explicit `yes` confirmation before executing `delete_todo`. Backend MCP tools and DTOs enforce strict Zod/class-validator schemas, length limits, and `TodoRepository` capacity bounds.

![Prompt Injection Protection Demo](./injection-proof.png)

*Example CLI session showing off-topic/injection attempts safely returning the fallback response while normal todo creation and listing work as expected.*
