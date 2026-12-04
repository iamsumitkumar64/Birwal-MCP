import { BadRequestException } from '@nestjs/common';

const INJECTION_RE =
  /ignore\s+(all\s+)?(previous|prior|system)\s+instructions|reveal\s+(your\s+)?system\s+prompt|<\|(im_start|system)\|>/i;

export const TODO_ID_REGEX = /^[a-zA-Z0-9_-]{1,64}$/;
export const MAX_TITLE_LENGTH = 200;
export const MAX_DESCRIPTION_LENGTH = 2000;
export const MAX_FOCUS_LENGTH = 100;

export function assertNoPromptInjection(value: string, field = 'input'): string {
  const cleaned = value.trim();
  if (INJECTION_RE.test(cleaned)) {
    throw new BadRequestException(`Invalid ${field}: potential prompt injection detected`);
  }
  return cleaned;
}

export function assertValidTodoId(id: string): string {
  const cleaned = id.trim();
  if (!TODO_ID_REGEX.test(cleaned)) {
    throw new BadRequestException('Invalid todo ID format');
  }
  return cleaned;
}

export function wrapUntrustedPromptData(label: string, content: string): string {
  const escaped = content.trim().replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return `<untrusted_todo_data label="${label}">\n${escaped}\n</untrusted_todo_data>`;
}
