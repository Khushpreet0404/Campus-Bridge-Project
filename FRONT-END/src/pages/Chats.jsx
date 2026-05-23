import React, { useState } from "react";

const Chats = () => {
  const [messages] = useState([
    { id: 1, sender: "other", text: "Hi, is this item still available?" },
    { id: 2, sender: "me", text: "Yes, it is still available." },
    { id: 3, sender: "other", text: "What is the final price?" },
    { id: 4, sender: "me", text: "₹500 is the final price." },
  ]);

  return (
    <div className="chat-page">

      {/* LEFT SIDEBAR */}
      <div className="chat-list">
        <h3>Chats</h3>

        <div className="chat-user active">
          <p>Rahul (Book Seller)</p>
          <span>Hey, is it available?</span>
        </div>

        <div className="chat-user">
          <p>Aman</p>
          <span>Thanks bro 👍</span>
        </div>

        <div className="chat-user">
          <p>Neha</p>
          <span>Can you reduce price?</span>
        </div>
      </div>

      {/* CHAT BOX */}
      <div className="chat-box">

        {/* HEADER */}
        <div className="chat-header">
          <h3>Rahul</h3>
          <span>Online</span>
        </div>

        {/* MESSAGES */}
        <div className="messages">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`msg ${msg.sender === "me" ? "me" : "other"}`}
            >
              {msg.text}
            </div>
          ))}
        </div>

        {/* INPUT */}
        <div className="input-box">
          <input placeholder="Type a message..." disabled />
          <button disabled>Send</button>
        </div>

      </div>

      {/* STYLES */}
      <style>{`
        .chat-page {
          display: grid;
          grid-template-columns: 280px 1fr;
          height: 100vh;
          background: #0b1220;
          color: white;
          font-family: sans-serif;
        }

        /* SIDEBAR */
        .chat-list {
          background: #111827;
          padding: 15px;
          border-right: 1px solid #1f2937;
        }

        .chat-list h3 {
          margin-bottom: 15px;
          color: #93c5fd;
        }

        .chat-user {
          padding: 10px;
          border-radius: 8px;
          margin-bottom: 10px;
          cursor: pointer;
          background: rgba(30,41,59,0.4);
        }

        .chat-user.active {
          border: 1px solid #3b82f6;
        }

        .chat-user p {
          margin: 0;
          font-weight: 500;
        }

        .chat-user span {
          font-size: 12px;
          color: #94a3b8;
        }

        /* CHAT BOX */
        .chat-box {
          display: flex;
          flex-direction: column;
        }

        .chat-header {
          padding: 15px;
          border-bottom: 1px solid #1f2937;
        }

        .chat-header h3 {
          margin: 0;
        }

        .chat-header span {
          font-size: 12px;
          color: #22c55e;
        }

        /* MESSAGES */
        .messages {
          flex: 1;
          padding: 15px;
          overflow-y: auto;
        }

        .msg {
          max-width: 60%;
          padding: 10px;
          margin-bottom: 10px;
          border-radius: 10px;
          font-size: 14px;
        }

        .me {
          background: #3b82f6;
          margin-left: auto;
          text-align: right;
        }

        .other {
          background: #1f2937;
        }

        /* INPUT */
        .input-box {
          display: flex;
          padding: 10px;
          border-top: 1px solid #1f2937;
        }

        .input-box input {
          flex: 1;
          padding: 10px;
          border-radius: 8px;
          border: none;
          background: #111827;
          color: white;
        }

        .input-box button {
          margin-left: 10px;
          padding: 10px 15px;
          background: #3b82f6;
          border: none;
          color: white;
          border-radius: 8px;
        }
      `}</style>

    </div>
  );
};

export default Chats;