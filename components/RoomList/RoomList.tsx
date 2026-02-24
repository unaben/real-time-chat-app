import { ArrowIcon, UsersIcon } from "../Svg";
import type { RoomListProps } from "./RoomList.types";
import styles from "./RoomList.module.css";

const RoomList = (props: RoomListProps) => {
  const { rooms, onJoin, disabled } = props;
  
  if (rooms?.length === 0) return null;  

  return (
    <div className={styles.container}>
      <p className={styles.heading}>Active {rooms.length > 1 ? 'rooms' : 'room'}</p>
      <ul className={styles.list}>
        {rooms?.map(({ room, occupants }) => (
          <li key={room} className={styles.item}>
            <div className={styles.itemLeft}>
              <div className={styles.roomName}>
                <span className={styles.hash}>#</span>
                {room}
              </div>
              <div className={styles.occupants}>
                <span className={styles.occupantsIcon}>
                  <UsersIcon />
                </span>
                <span className={styles.occupantNames}>
                  {occupants.join(", ")}
                </span>
                <span className={styles.count}>{occupants.length}</span>
              </div>
            </div>
            <button
              className={styles.joinBtn}
              onClick={() => onJoin(room)}
              disabled={disabled}
              title={disabled ? "Enter a username first" : `Join #${room}`}
            >
              <ArrowIcon />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RoomList;
