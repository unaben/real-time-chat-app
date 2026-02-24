import type { RoomInfo } from "@/types/chat.type";

export type RoomListProps = {
    rooms: Array<RoomInfo>;
    onJoin: (room: string) => void;
    disabled: boolean; // true when username is empty
  };