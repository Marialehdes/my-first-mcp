\# MCP Server Build Process



\## What I Built

I built a Project Timer MCP server that adds time-tracking functionality to Claude Code. The server includes two tools: start\_timer and stop\_timer. The start\_timer tool records the start time for a named task, and the stop\_timer tool calculates and returns the elapsed time. I chose this design because it is simple, practical, and clearly demonstrates how MCP tools work together. In the long run, I also believe this can be helpful to use.



\## How Claude Code Helped

Claude Code was used to generate the initial MCP server structure and tool definitions. A prompt that worked well asked Claude to create two tools, explain each part of the code with comments, and keep the server simple for a first MCP project. This helped me understand how tools are registered and how input parameters are handled.



\## Debugging Journey

One challenge I encountered was following along with the directions. I was too afraid to make a mistake which made me be too careful and not really enjoy the process. Overall, the directions were super helpful and I was able to finish my project feeling fulfilled. Another problem I encountered was not fully understanding what Claude was asking me at times. I just had to question some things and double check before moving on.



\## How MCP Works

MCP allows external servers to provide tools that AI coding assistants can call. The MCP server runs as a Node.js process and communicates with Claude Code through standard input and output. Tools are defined in the server and exposed to Claude, which decides when to call them based on the user’s request.



\## What I Learned

Through this assignment, I learned how MCP servers are structured, how tools are registered, and how AI tools can be extended with custom functionality. I also learned the many things we can do with code.



