import { createServer } from "node:http";
import next from "next";
import { Server } from "socket.io";

const dev = process.env.NODE_ENV !== "production";
const hostname = process.env.HOSTNAME || "localhost";
const port = parseInt(process.env.PORT || "3000", 10);

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

// ── Room state ────────────────────────────────────────────
// { "general": ["alice", "bob"] }
const rooms = new Map<string, Set<string>>();

function getRoomsPayload() {
  return Array.from(rooms.entries()).map(([room, occupants]) => ({
    room,
    occupants: Array.from(occupants),
  }));
}

// ─────────────────────────────────────────────────────────
app.prepare().then(() => {
  const httpServer = createServer(handle);
  const io = new Server(httpServer);

  io.on("connection", (socket) => {
    console.log(`User connected: ${socket.id}`);

    // Send current room list to the newly connected client
    socket.emit("rooms_update", getRoomsPayload());

    // Client explicitly requests the current room list after
    // registering its "rooms_update" listener — avoids the race
    // condition where the server's initial emit on "connection"
    // fires before the client listener is attached.
    socket.on("get_rooms", () => {
      const payload = getRoomsPayload();
      console.log("rooms payload______________________:", JSON.stringify(payload)); // ← add this
      socket.emit("rooms_update", payload);
    });

    // ── join-room ───────────────────────────────────────
    socket.on(
      "join-room",
      ({ room, username }: { room: string; username: string }) => {
        socket.join(room);

        if (!rooms.has(room)) rooms.set(room, new Set());
        rooms.get(room)!.add(username);

        // store on socket for cleanup on disconnect
        socket.data.room = room;
        socket.data.username = username;

        console.log(`User ${username} joined room ${room}`);

        socket.to(room).emit("user_joined", `${username} joined the room`);

        // broadcast updated room list to everyone
        io.emit("rooms_update", getRoomsPayload());
      }
    );

    // ── message ─────────────────────────────────────────
    socket.on(
      "message",
      ({
        room,
        message,
        sender,
      }: {
        room: string;
        message: string;
        sender: string;
      }) => {
        console.log(`Message from ${sender} in room ${room}: ${message}`);
        socket.to(room).emit("message", { sender, message });
      }
    );

    // ── disconnect ──────────────────────────────────────
    socket.on("disconnect", () => {
      const { room, username } = socket.data;

      if (room && username) {
        const occupants = rooms.get(room);
        if (occupants) {
          occupants.delete(username);
          if (occupants.size === 0) rooms.delete(room);
          else socket.to(room).emit("user_left", `${username} left the room`);
        }

        // broadcast updated room list to everyone
        io.emit("rooms_update", getRoomsPayload());
      }

      console.log(`User disconnected: ${socket.id}`);
    });
  });

  httpServer.listen(port, () => {
    console.log(`Server running at http://${hostname}:${port}`);
  });
});
