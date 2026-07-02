# Customer Assistant Frontend

React + TypeScript chat interface for the customer service agent.

## Features

- Real-time chat with AI customer assistant
- Message history per session
- Simple, responsive UI
- Connects to backend API

## Setup

### Prerequisites

- Node.js 18+
- pnpm

### Installation

```bash
cd frontend
pnpm install
```

## Development

```bash
pnpm dev
```

Opens at `http://localhost:5173`

**Note:** Backend must be running on `http://localhost:3001` for chat to work.

## Building

```bash
pnpm build
```

Produces optimized build in `dist/`

## Tech Stack

- React 18
- TypeScript
- Vite
- Oxlint

## How It Works

1. User types a message in the chat input
2. Message sent to backend `/chat` endpoint with thread ID `user-1`
3. Backend returns AI response from agent
4. Response displayed in chat history

## Environment

- Backend API: `http://localhost:3001`
- Frontend: `http://localhost:5173` (dev) or custom host (production)

To change backend URL, edit `App.tsx` line 25.
