export type ChatMessageProps = {
  sender: string | "system";
  message: string;
  isOwnMessage: boolean;
};
