import "dotenv/config";
import { MCPAdapter } from "@langchain/mcp-adapters";
import { createAgent } from "langchain";

async function main() {
    const adapter = new MCPAdapter({
        servers: {
            todo: { url: process.env.MCP_SERVER_URL || "http://localhost:8090/mcp/todo" },
        },
    });

    try {
        const tools = await adapter.listTools();
        console.log("Available tools:", tools.map((tool) => tool.name));

        const agent = createAgent({
            model: `google-genai:${process.env.MODEL_NAME || "gemini-2.5-flash"}`,
            tools: tools,
            systemPrompt:
                "You are a helpful assistant that manages todo list using MCP tools.",
        });

        const result = await agent.invoke({
            messages: [{ role: "user", content: "" }],
        });

        const lastMessage = result.messages[result.messages.length - 1];
        console.log("\nAgent Response:\n", lastMessage.content);
    } catch (err) {
        console.log("Agent Error =", err);
    } finally {
        await adapter.close();
    }
}

main().catch(console.error);
