// src/pages/Message.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function Message() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipient, setRecipient] = useState(null);
  const [text, setText] = useState("");
  const [status, setStatus] = useState(null);
  const [socket, setSocket] = useState(null);
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    // ✅ Fetch recipient info via normal REST API
    fetch(`http://10.173.122.87:8080/api/students/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch user");
        return res.json();
      })
      .then(setRecipient)
      .catch((err) => console.error("Error fetching recipient:", err));

    // ✅ Initialize WebSocket connection
    const ws = new WebSocket(`ws://10.173.122.87:8080/ws/${id}`);

    ws.onopen = () => {
      console.log("✅ Connected to WebSocket server");
      setStatus({ type: "success", message: "Connected to chat server." });
    };

    ws.onmessage = (event) => {
      console.log("📩 New message:", event.data);
      setMessages((prev) => [...prev, `User: ${event.data}`]);
    };

    ws.onerror = (error) => {
      console.error("⚠️ WebSocket error:", error);
      setStatus({ type: "error", message: "WebSocket connection error." });
    };

    ws.onclose = () => {
      console.warn("❌ WebSocket closed");
      setStatus({ type: "error", message: "Connection closed by server." });
    };

    setSocket(ws);

    // ✅ Cleanup when user leaves the chat
    return () => {
      ws.close();
    };
  }, [id]);

  // ✅ Send message through WebSocket
  const handleSend = (e) => {
    e.preventDefault();
    if (!text.trim()) {
      setStatus({ type: "error", message: "Please write a message." });
      return;
    }

    if (socket && socket.readyState === WebSocket.OPEN) {
      const messageObject = { to: id, message: text };
      socket.send(JSON.stringify(messageObject));

      // show message in UI
      setMessages((prev) => [...prev, `You: ${text}`]);
      setText("");
      setStatus({ type: "success", message: "Message sent!" });
    } else {
      setStatus({ type: "error", message: "WebSocket not connected." });
    }
  };

  return (
    <div className="container" style={{ marginTop: 30, maxWidth: 640 }}>
      <div className="card" style={{ padding: 16 }}>
        <h3>Chat with {recipient ? recipient.name : "User"}</h3>

        {/* Chat Window */}
        <div
          style={{
            border: "1px solid #ddd",
            borderRadius: 5,
            padding: 10,
            height: 250,
            overflowY: "auto",
            marginBottom: 10,
            backgroundColor: "#f9f9f9",
          }}
        >
          {messages.length === 0 ? (
            <p style={{ color: "#777" }}>No messages yet...</p>
          ) : (
            messages.map((msg, i) => <p key={i}>{msg}</p>)
          )}
        </div>

        {/* Send Box */}
        <form onSubmit={handleSend}>
          <textarea
            rows={3}
            placeholder="Write your message..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            style={{
              resize: "vertical",
              width: "100%",
              padding: "8px",
              borderRadius: "5px",
              border: "1px solid #ccc",
            }}
          />

          <div style={{ marginTop: 10, display: "flex", gap: 8 }}>
            <button
              className="btn btn-primary"
              type="submit"
              disabled={!socket || socket.readyState !== WebSocket.OPEN}
            >
              Send
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate(-1)}
            >
              Cancel
            </button>
          </div>

          {status && (
            <div
              style={{
                marginTop: 10,
                color: status.type === "error" ? "red" : "green",
              }}
            >
              {status.message}
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
