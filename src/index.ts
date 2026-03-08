import "dotenv/config";
import { runAgent } from "./agent.js";

async function main() {
  const result = await runAgent("What files are in the current directory?", {
    allowedTools: ["Bash", "Glob"],
  });

  console.log("Result:", result);
}

main().catch(console.error);
