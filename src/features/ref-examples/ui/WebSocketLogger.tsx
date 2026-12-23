import { useEffect, useRef } from "react";
import { refMessagesPath } from "shared/config/ref-messages";

export function WebSocketLogger() {
  const connection = useRef<WebSocket | null>(null);

  useEffect(() => {
    function logMessage(event: MessageEvent) {
      console.log("Сообщение WebSocket:", event.data);
    }

    const connectionAddress = new URL(refMessagesPath, window.location.href);
    connectionAddress.protocol =
      window.location.protocol === "https:" ? "wss:" : "ws:";

    const connectionStartTimeout = window.setTimeout(() => {
      const socket = new WebSocket(connectionAddress);
      socket.addEventListener("message", logMessage);
      connection.current = socket;
    }, 0);

    return () => {
      window.clearTimeout(connectionStartTimeout);
      connection.current?.removeEventListener("message", logMessage);
      connection.current?.close();
      connection.current = null;
    };
  }, []);

  return <p>При открытии страницы в консоли появится сообщение от сервера.</p>;
}
