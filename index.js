// ============================================================
// My First MCP Server — A simple task timer
// ============================================================
// This server exposes two tools to Claude Code:
//   1. start_timer  — begins timing a named task
//   2. stop_timer   — stops the timer and reports elapsed time
//
// Timer data is stored in a local JSON file (timers.json).
// ============================================================

const fs = require("fs");
const path = require("path");
const { McpServer } = require("@modelcontextprotocol/sdk/server/mcp.js");
const { StdioServerTransport } = require("@modelcontextprotocol/sdk/server/stdio.js");
const { z } = require("zod");

// --- File path for persisting timer data ---
const TIMERS_FILE = path.join(__dirname, "timers.json");

// --- Helper: read all timers from disk ---
function loadTimers() {
  if (!fs.existsSync(TIMERS_FILE)) return {};
  const raw = fs.readFileSync(TIMERS_FILE, "utf-8");
  return JSON.parse(raw);
}

// --- Helper: write all timers to disk ---
function saveTimers(timers) {
  fs.writeFileSync(TIMERS_FILE, JSON.stringify(timers, null, 2));
}

// --- Create the MCP server ---
const server = new McpServer({
  name: "timer-server",       // Name shown to Claude Code
  version: "1.0.0",
});

// ---- Tool 1: start_timer ----
// Saves the current timestamp for the given task name.
server.tool(
  "start_timer",                          // tool name
  "Start timing a task",                  // description shown to the LLM
  { task_name: z.string() },              // input schema (validated with Zod)
  async ({ task_name }) => {
    const timers = loadTimers();
    timers[task_name] = Date.now();        // store current time in ms
    saveTimers(timers);

    return {
      content: [
        { type: "text", text: `Timer started for "${task_name}".` },
      ],
    };
  }
);

// ---- Tool 2: stop_timer ----
// Reads the start time, calculates elapsed seconds, and returns a message.
server.tool(
  "stop_timer",
  "Stop timing a task and report elapsed time",
  { task_name: z.string() },
  async ({ task_name }) => {
    const timers = loadTimers();

    // Check that a timer exists for this task
    if (timers[task_name] === undefined) {
      return {
        content: [
          { type: "text", text: `No running timer found for "${task_name}".` },
        ],
        isError: true,
      };
    }

    // Calculate elapsed time
    const elapsedMs = Date.now() - timers[task_name];
    const elapsedSec = (elapsedMs / 1000).toFixed(2);

    // Clean up — remove the finished timer
    delete timers[task_name];
    saveTimers(timers);

    // Build a human-friendly message
    const minutes = Math.floor(elapsedMs / 60000);
    const seconds = ((elapsedMs % 60000) / 1000).toFixed(1);
    const friendly =
      minutes > 0 ? `${minutes} min ${seconds} sec` : `${seconds} sec`;

    return {
      content: [
        {
          type: "text",
          text: `Timer stopped for "${task_name}". Elapsed time: ${friendly} (${elapsedSec}s total).`,
        },
      ],
    };
  }
);

// --- Start the server using stdio transport ---
// Claude Code communicates with MCP servers over stdin/stdout.
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Timer MCP server is running.");   // stderr so it doesn't interfere with protocol
}

main().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
