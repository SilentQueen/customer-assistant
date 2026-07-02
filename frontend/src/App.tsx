import { useState } from 'react';

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");

  const sendMessages = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      role: "user",
      content: input,
    };

    // update to display as conversation in chat screen
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput("");

    const res = await fetch("http://localhost:3001/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: input,
        threadId: "user-1",
      }),
    });

    const data = await res.json();

    const aiMessage: Message = {
      role: "assistant",
      content: data.response,
    };

    setMessages([...updatedMessages, aiMessage]);
  };

  return (
    <div style={{ padding: 20, maxWidth: 600, margin: "0 auto" }}>
      <h2>Customer Assistant</h2>

      <div style={{ minHeight: 400, border: "1px solid #ddd", padding: 10 }}>
        {messages.map((m, i) => (
          <div key={i} style={{ margin: "10px 0" }}>
            <b>{m.role}:</b> {m.content}
          </div>
        ))}
      </div>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Ask about your order..."
        style={{ width: "80%", padding: 8 }}
      />

      <button onClick={sendMessages}>Send</button>
    </div>
  );
}