import express from "express";
import cors from "cors";
import { app as agent } from "./graph/agent";
import { HumanMessage } from "@langchain/core/messages";

const server = express();

server.use(cors({ origin: "http://localhost:3000" }));
server.use(express.json());

server.post("/chat", async (req, res) => {
  try {
    const { message, threadId } = req.body;

    if (!message || !threadId) {
      return res.status(400).json({ error: "message is required" });
    }

    const result = await agent.invoke(
        {
            messages: [
                new HumanMessage(message),
            ]
        },
        {
            configurable: {
            thread_id: threadId,
            },
        }
    );

    const lastMessage = result.messages[result.messages.length - 1];

    res.json({
      response: lastMessage.content
    });

  } catch (err: any) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

server.listen(3001, () => {
  console.log("Server running on http://localhost:3001");
});