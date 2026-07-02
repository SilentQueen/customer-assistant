# Customer Assistant

An AI-powered customer service agent built with LangGraph and Groq. Handles customer inquiries and provides order status information through agentic tool use.

## Features

- **Agentic AI**: Uses LangGraph state graphs for multi-turn conversation with tool invocation
- **Tool Use**: Equipped with order status lookup tool for real-time customer support
- **Conversation Memory**: Persists chat history per thread using checkpoint system
- **Type-Safe**: Full TypeScript support with Zod schema validation
- **Production Ready**: CORS-restricted, input validation, secure error handling

## Tech Stack

- **LLM**: Groq (fast inference)
- **Agent Framework**: LangGraph
- **Server**: Express.js
- **Language**: TypeScript
- **Validation**: Zod
- **Runtime**: Node.js

## Setup

### Prerequisites

- Node.js 18+
- pnpm (or npm/yarn)
- Groq API key (get one at [console.groq.com](https://console.groq.com))

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/customer-assistant.git
   cd customer-assistant/backend
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   # Edit .env and add your Groq API key
   ```

## Running

**Development:**
```bash
pnpm dev
```

**Production:**
```bash
pnpm build
pnpm start
```

Server runs on `http://localhost:3001`

## API

### POST /chat

Send a message to the customer assistant.

**Request:**
```json
{
  "message": "What is the status of my order?",
  "threadId": "user-123"
}
```

**Response:**
```json
{
  "response": "Your order #12345 has been shipped. It will arrive tomorrow."
}
```

## Architecture

The agent uses a state graph pattern:

```
START → Chatbot (LLM) → Tools (if needed) → Chatbot → END
```

1. **Chatbot Node**: Invokes LLM with conversation history
2. **Tool Node**: Executes tools (e.g., order status lookup) when needed
3. **Memory**: MemorySaver persists messages per thread ID

## Available Tools

- **get_order_status**: Retrieves order status by order ID
  - Returns: Order ID, status, and estimated delivery time

## Security

- Environment variables loaded from `.env` (not in git)
- CORS restricted to localhost (configure for production)
- Input validation on all endpoints
- No sensitive data in error responses

## Learning Resources

This project demonstrates:
- Building agentic AI systems with LangGraph
- Tool binding and invocation patterns
- Conversation memory with checkpointers
- TypeScript + Express server setup

## License

ISC

## Author

Sangeetha Kadarkarai
