"use client";

import React, { useState } from "react";
import { SendIcon } from "../Svg";
import type { ChatFormProps } from "./ChatForm.types";
import styles from "./ChatForm.module.css";

const ChatForm = ({ onSendMessage }: ChatFormProps) => {
  const [message, setMessage] = useState<string>("");

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (message.trim() !== "") {
      onSendMessage(message);
      setMessage("");
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.inputRow}>
        <input
          className={styles.input}
          type="text"
          onChange={(e) => setMessage(e.target.value)}
          value={message}
          placeholder="Type your message here..."
          autoComplete="off"
        />
        <button
          className={styles.sendBtn}
          type="submit"
          disabled={!message.trim()}
          aria-label={message.length < 1 ? 'Enter a message first' : 'Send message'}
          title={message.length < 1 ? 'Enter a message first' : 'Send message'}
        >
          <SendIcon />
        </button>
      </div>
    </form>
  );
};

export default ChatForm;
