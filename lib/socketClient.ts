import { io, Socket } from "socket.io-client";

declare global {
  interface Window {
    _socketClient?: Socket;
  }
}

function getSocket(): Socket {
  if (typeof window === "undefined") {
    // SSR — return a detached instance that never connects
    return io({ autoConnect: false });
  }

  // Reuse existing instance across HMR cycles so we never
  // create duplicate connections on every file save in dev
  if (!window._socketClient) {
    window._socketClient = io({ autoConnect: false });
    window._socketClient.connect();
  }

  return window._socketClient;
}

export const socketClient = getSocket();