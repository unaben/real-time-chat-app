"use client";

import RoomList from "../RoomList/RoomList";
import { ChatBubbleIcon, UserIcon, RoomIcon, ArrowIcon } from "../Svg";
import type { JoinScreenProps } from "./JoinScreen.types";
import styles from "./JoinScreen.module.css";

const JoinScreen = (props: JoinScreenProps) => {
  const {
    username,
    room,
    activeRooms,
    onUsernameChange,
    onRoomChange,
    onSubmit,
    onJoinDirect,
  } = props;

  return (
    <div className={styles.container}>
      <div className={styles.logo}>
        <ChatBubbleIcon />
      </div>

      <div className={styles.heading}>
        <h1 className={styles.title}>Join a room</h1>
        <p className={styles.subtitle}>
          Enter your name and a room to get started
        </p>
      </div>

      <form className={styles.form} onSubmit={onSubmit} noValidate>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="username">
            Username
          </label>
          <div className={styles.inputWrapper}>
            <span className={styles.inputIcon}>
              <UserIcon />
            </span>
            <input
              id="username"
              className={styles.input}
              type="text"
              placeholder="e.g. alex"
              value={username}
              onChange={(e) => onUsernameChange(e.target.value)}
              autoComplete="off"
              autoFocus
            />
          </div>
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="room">
            Room
          </label>
          <div className={styles.inputWrapper}>
            <span className={styles.inputIcon}>
              <RoomIcon />
            </span>
            <input
              id="room"
              className={styles.input}
              type="text"
              placeholder="e.g. general"
              value={room}
              onChange={(e) => onRoomChange(e.target.value)}
              autoComplete="off"
            />
          </div>
        </div>

        <button
          className={styles.submitBtn}
          type="submit"
          disabled={!username.trim() || !room.trim()}
        >
          <span>Join Room</span>
          <ArrowIcon />
        </button>
      </form>

      {activeRooms?.length > 0 && (
        <div className={styles.divider}>
          <span>or join an active room</span>
        </div>
      )}

      <RoomList
        rooms={activeRooms}
        onJoin={onJoinDirect}
        disabled={!username.trim()}
      />
    </div>
  );
};

export default JoinScreen;
