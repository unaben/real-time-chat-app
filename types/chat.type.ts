export type Message = {
  sender: string | "system";
  message: string;
};

export type RoomInfo = {
  room: string;
  occupants: string[];
};
