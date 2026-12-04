import { DynamicStructuredTool, type StructuredToolInterface } from "@langchain/core/tools";
import * as z from "zod";

const INJECTION_RE =
    /ignore\s+(all\s+)?(previous|prior|system)\s+instructions|reveal\s+(your\s+)?system\s+prompt|<\|(im_start|system)\|>/i;

const SECRET_RE = /AIza[0-9A-Za-z\-_]{35}|sk-[A-Za-z0-9]{20,}/;

const ALLOWED_TOOLS = new Set([
    "create_todo",
    "get_todos",
    "get_todo_by_id",
    "update_todo",
    "delete_todo",
]);

const OutputSchema = z.string().trim().min(1).max(4000);

export function guardInput(raw: string): string | null {
    const text = raw.trim();
    if (!text || text.length > 2000 || INJECTION_RE.test(text)) {
        return null;
    }
    return `<user_request>\n${text}\n</user_request>`;
}

export function validateOutput(content: unknown): string {
    const fallback = "I could not generate a valid response. Please try again.";
    const text = typeof content === "string" ? content : "";
    const parsed = OutputSchema.safeParse(text);
    if (!parsed.success || SECRET_RE.test(parsed.data)) {
        return fallback;
    }
    return parsed.data;
}

export function protectTools(
    tools: StructuredToolInterface[],
    confirmDelete: (id: string) => Promise<boolean>,
): StructuredToolInterface[] {
    return tools
        .filter((t) => ALLOWED_TOOLS.has(t.name.replace(/^todo_/, "")))
        .map(
            (t) =>
                new DynamicStructuredTool({
                    name: t.name,
                    description: t.description,
                    schema: t.schema as z.ZodTypeAny,
                    func: async (input: unknown) => {
                        if (t.name.endsWith("delete_todo")) {
                            const id = (input as { id?: string })?.id ?? "";
                            if (!(await confirmDelete(id))) {
                                return "Deletion cancelled by user.";
                            }
                        }
                        return t.invoke(input);
                    },
                }),
        );
}
