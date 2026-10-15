import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import chat from "./api/chat";

function chatDevServer(): Plugin {
  return {
    name: 'portfolio-chat-api',
    configureServer(server) {
      server.middlewares.use('/api/chat', async (req, res) => {
        let raw = '';
        try {
          for await (const chunk of req) {
            raw += chunk.toString();
            if (Buffer.byteLength(raw) > 24000) { res.statusCode = 413; res.end(); return; }
          }
          const body = raw ? JSON.parse(raw) : undefined;
          await chat({ method: req.method, headers: req.headers, socket: req.socket, body }, {
            status(code) { res.statusCode = code; return this; },
            setHeader(name, value) { res.setHeader(name, value); },
            json(value) { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(value)); },
          });
        } catch { res.statusCode = 400; res.end(JSON.stringify({ error: 'Invalid request.' })); }
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'GEMINI_');
  if (env.GEMINI_API_KEY) process.env.GEMINI_API_KEY = env.GEMINI_API_KEY;
  if (env.GEMINI_MODEL) process.env.GEMINI_MODEL = env.GEMINI_MODEL;
  return ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    chatDevServer(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          // Keep the CommonJS bridge out of the lazy 3D chunk: React needs it at startup.
          if (id.includes("commonjsHelpers")) return "react-vendor";
          if (!id.includes("node_modules")) return undefined;
          const norm = id.replace(/\\/g, "/");
          if (/\/node_modules\/(three|@react-three\/fiber|@react-three\/drei)\//.test(norm)) {
            return "avatar-vendor";
          }
          if (/\/node_modules\/(react|react-dom|scheduler|react-router|react-router-dom|@remix-run\/router)\//.test(norm)) {
            return "react-vendor";
          }
          if (/\/node_modules\/(framer-motion|motion-dom|motion-utils)\//.test(norm)) {
            return "motion-vendor";
          }
          return undefined;
        },
      },
    },
  },
});
});
