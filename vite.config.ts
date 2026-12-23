import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import type { ViteDevServer } from "vite";
import { WebSocketServer } from "ws";
import { refMessagesPath } from "./src/shared/config/ref-messages/index.ts";

function serveRefMessages(server: NonNullable<ViteDevServer["httpServer"]>) {
  const webSocketServer = new WebSocketServer({ noServer: true });

  server.on("upgrade", (request, connection, handshakeData) => {
    if (request.url !== refMessagesPath) {
      return;
    }

    webSocketServer.handleUpgrade(
      request,
      connection,
      handshakeData,
      (socket) => {
        socket.on("error", (error) => console.error(error));
        socket.send("Соединение установлено.");
      },
    );
  });

  server.once("close", () => webSocketServer.close());
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: "ref-messages",
      configureServer({ httpServer }) {
        if (httpServer) {
          serveRefMessages(httpServer);
        }
      },
      configurePreviewServer({ httpServer }) {
        serveRefMessages(httpServer);
      },
    },
  ],
  resolve: {
    tsconfigPaths: true,
  },
});
