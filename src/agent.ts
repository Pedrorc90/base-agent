import { query } from "@anthropic-ai/claude-agent-sdk";
import type { Options, SDKMessage, SDKResultMessage } from "@anthropic-ai/claude-agent-sdk";

export interface AgentConfig {
  systemPrompt?: string;
  allowedTools?: string[];
  maxTurns?: number;
}

export async function runAgent(
  prompt: string,
  config: AgentConfig = {}
): Promise<string> {
  const options: Options = {
    systemPrompt: config.systemPrompt,
    allowedTools: config.allowedTools ?? ["Read", "Write", "Edit", "Bash", "Glob", "Grep"],
    maxTurns: config.maxTurns ?? 10,
    permissionMode: "acceptEdits",
    model: "claude-haiku-4-5-20251001",
  };

  let result = "";

  for await (const message of query({ prompt, options })) {
    const msg = message as SDKMessage;

    if (msg.type === "result") {
      const resultMsg = msg as SDKResultMessage;
      if (resultMsg.subtype === "success") {
        result = resultMsg.result;
      }
    }
  }

  return result;
}
