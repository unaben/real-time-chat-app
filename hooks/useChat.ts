import { useEffect, useState } from "react";
import { socketClient } from "@/lib/socketClient";
import type { Message, RoomInfo } from "@/types/chat.type";

export function useChat() {
  const [room, setRoom] = useState<string>("");
  const [username, setUsername] = useState<string>("");
  const [joined, setJoined] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [activeRooms, setActiveRooms] = useState<RoomInfo[]>([]);

 const addMessage = (msg: Message) => setMessages((prev) => [...prev, msg]);

  const joinRoom = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (room.trim() && username.trim()) {
      socketClient.emit("join-room", { room, username });
      setJoined(true);
    }
  };

  const joinRoomDirect = (roomName: string) => {
    if (roomName && username.trim()) {
      setRoom(roomName);
      socketClient.emit("join-room", { room: roomName, username });
      setJoined(true);
    }
  };

  const sendMessage = (message: string) => {
    addMessage({ sender: username, message });
    socketClient.emit("message", { room, message, sender: username });
  };

 useEffect(() => {
    const handleMessage = (data: Message) => addMessage(data);
    const handleUserJoined = (message: string) =>
      addMessage({ sender: "system", message });
    const handleUserLeft = (message: string) =>
      addMessage({ sender: "system", message });
    const handleRoomsUpdate = (rooms: RoomInfo[]) => setActiveRooms(rooms);
  
    socketClient.on("message", handleMessage);
    socketClient.on("user_joined", handleUserJoined);
    socketClient.on("user_left", handleUserLeft);
    socketClient.on("rooms_update", handleRoomsUpdate);
  
    return () => {
      socketClient.off("message", handleMessage);
      socketClient.off("user_joined", handleUserJoined);
      socketClient.off("user_left", handleUserLeft);
      socketClient.off("rooms_update", handleRoomsUpdate);
    };
  }, []);

  return {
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
  };
}
