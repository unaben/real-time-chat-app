"use client";

import ChatRoom from "../ChatRoom/ChatRoom";
import JoinScreen from "../JoinScreen/JoinScreen";
import { useChat } from "@/hooks/useChat";
import styles from "./ChatAppWrapper.module.css";

export default function ChatAppWrapper() {
  const {
    room,
    setRoom,
    username,
    setUsername,
    joined,
    messages,
    activeRooms,
    joinRoom,
    joinRoomDirect,
    sendMessage,
  } = useChat();

  return (
    <main className={styles.main}>
      <div className={styles.inner}>
        {joined ? (
          <ChatRoom
            room={room}
            username={username}
            messages={messages}
            onSendMessage={sendMessage}
          />
        ) : (
          <JoinScreen
            username={username}
            room={room}
            activeRooms={activeRooms}
            onUsernameChange={setUsername}
            onRoomChange={setRoom}
            onSubmit={joinRoom}
            onJoinDirect={joinRoomDirect}
          />
        )}
      </div>
    </main>
  );
}
