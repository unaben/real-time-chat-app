import type { Message } from "@/types/chat.type";

export type ChatRoomProps = {
  room: string;
  username: string;
  messages: Array<Message>;
  onSendMessage: (message: string) => void;
};
