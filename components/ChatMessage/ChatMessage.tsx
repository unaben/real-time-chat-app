import cn from "classnames";
import type { ChatMessageProps } from "./ChatMessage.types";
import styles from "./ChatMessage.module.css";


const ChatMessage = (props: ChatMessageProps) => {
  const { isOwnMessage, message, sender } = props;
  const isSystemMessage = sender === "system";
  return (
    <div
      className={cn(
        styles.container,
        { [styles.center]: isSystemMessage },
        { [styles.end]: isOwnMessage }
      )}
    >
      <div
        className={cn(styles.wrapper, {
          [styles.grayBgColor]: isSystemMessage,
          [styles.blueBgColor]: isOwnMessage,
        })}
      >
        {!isSystemMessage && <p>{sender}</p>}
        <p>{message}</p>
      </div>
    </div>
  );
};

export default ChatMessage;
