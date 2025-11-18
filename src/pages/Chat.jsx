import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function Chat() {
  const { id } = useParams();
  const [ws, setWs] = useState(null);
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("Connecting...");

  useEffect(() => {
    // Connect to WebSocket backend
    const socket = new WebSocket(`ws://10.173.122.87:8080/ws/${id}`);

    socket.onopen = () => {
      console.log("✅ WebSocket Connected");
      setStatus("Connected");
    };

    socket.onmessage = (event) => {
      const data = event.data;
      console.log("📩 Message received:", data);
      setMessages((prev) => [...prev, data]);
    };

    socket.onerror = (error) => {
      console.error("❌ WebSocket error:", error);
      setStatus("Error occurred");
    };

    socket.onclose = (event) => {
      console.warn("❌ WebSocket closed", event.code, event.reason);
      setStatus("Disconnected");
    };

    setWs(socket);

    return () => socket.close();
  }, [id]);

  const handleSend = () => {
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(message);
      setMessages((prev) => [...prev, `You: ${message}`]);
      setMessage("");
    } else {
      setStatus("Not connected");
    }
  };

  return (
    <div className="container">
      <div className="card" style={{ marginTop: 12 }}>
        <h3>Message Alumni</h3>
        <div className="small" style={{ color: "gray" }}>
          Status: {status}
        </div>

        <div
          style={{
            border: "1px solid #ccc",
            borderRadius: 8,
            padding: 8,
            height: 200,
            overflowY: "auto",
            marginTop: 8,
          }}
        >
          {messages.length === 0 ? (
            <div style={{ color: "#aaa" }}>No messages yet</div>
          ) : (
            messages.map((msg, idx) => <div key={idx}>{msg}</div>)
          )}
        </div>

        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="input"
          rows={3}
          placeholder="Type your message..."
          style={{ marginTop: 8, width: "100%" }}
        />

        <div style={{ marginTop: 8 }}>
          <button className="btn btn-primary" onClick={handleSend}>
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
