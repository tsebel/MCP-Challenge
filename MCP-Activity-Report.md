# MCP Activity Report

## Task 1: MCP Setup

- Configured VS Code with Tenx MCP server following documentation.
- Added `.github/copilot-instructions.md` for AI agent rules.
- MCP server connected and running (`server: running` confirmed).
- Encountered long loading during MCP activation.

## Task 2: Research & Configure

- Created rules file to guide AI behavior:
  - Step-by-step explanations
  - Clear coding style
  - Ask clarifying questions
- Tested AI with the question: "Explain REST API in simple terms"
  - AI responded with structured, beginner-friendly explanation
  - MCP extensions loading took too long, had to skip MCP
- Created a small Node.js Express API project (`index.js`, `package.json`, `README.md`) using AI agent
  - Demonstrates rules file influencing AI behavior even without MCP

## Observations

- AI follows rules even when MCP is skipped
- MCP ensures logging, but is not required for rules to take effect
- Documenting troubleshooting steps is crucial

## Insights

- Rules file effectively controls AI agent behavior
- MCP provides analytics and logging but challenges with loading can occur
- Effort, curiosity, and documentation are key for success
