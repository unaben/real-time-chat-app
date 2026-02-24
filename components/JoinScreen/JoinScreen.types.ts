import { RoomInfo } from "@/types/chat.type";

export type JoinScreenProps = {
  username: string;
  room: string;
  activeRooms: Array<RoomInfo>;
  onUsernameChange: (value: string) => void;
  onRoomChange: (value: string) => void;
  onSubmit: (e: React.SubmitEvent<HTMLFormElement>) => void;
  onJoinDirect: (room: string) => void;
};
