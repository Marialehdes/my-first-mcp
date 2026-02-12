\# Project Timer MCP Server



\## What This Server Does

This MCP server adds a simple project timer to Claude Code. It allows Claude to start and stop timers for named tasks and report how long each task took. This is useful for tracking time spent on homework, coding sessions, or other focused work.



\## Installation

1\. Clone or download this repository.

2\. Make sure Node.js is installed.

3\. Install dependencies with 'npm install' (if needed).

4\. Register the server with Claude Code using: 

claude mcp add my-first-mcp --transport stdio -- node C:\\Users\\Maria\\mcp-projects\\my-first-mcp\\index.js

5\. Restart Claude Code and reconnect MCP servers.



\## Usage Examples

\- “Start a timer for my homework task.”

\- “Stop the timer for my homework task.”



Claude will return the elapsed time in a human-readable format.



\## Limitations

This server stores timers locally and only tracks one active timer per task name. Timers are not persisted across different machines.



