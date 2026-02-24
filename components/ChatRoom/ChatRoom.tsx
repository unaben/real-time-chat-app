"use client";

import ChatForm from "@/components/ChatForm/ChatForm";
import ChatMessage from "@/components/ChatMessage/ChatMessage";
import { HashIcon } from "../Svg";
import type { ChatRoomProps } from "./ChatRoom.types";
import styles from "./ChatRoom.module.css";

const ChatRoom = (props: ChatRoomProps) => {
  const { room, username, messages, onSendMessage } = props;
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <div className={styles.roomIcon}>
            <HashIcon />
          </div>
          <div className={styles.roomInfo}>
            <span className={styles.roomName}>{room}</span>
            <span className={styles.roomStatus}>
              <span className={styles.liveDot} />
              live
            </span>
          </div>
        </div>
      </div>

      <div className={styles.messages}>
        {messages.map((msg, index) => (
          <ChatMessage
            key={`${msg.sender}-${index}`}
            message={msg.message}
            sender={msg.sender}
            isOwnMessage={msg.sender === username}
          />
        ))}
      </div>

      <div className={styles.inputArea}>
        <ChatForm onSendMessage={onSendMessage} />
      </div>
    </div>
  );
};

export default ChatRoom;
