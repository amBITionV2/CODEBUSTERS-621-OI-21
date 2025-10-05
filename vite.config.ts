import { defineConfig, type PluginOption } from "vite";
import react from "@vitejs/plugin-react-swc";
import componentTagger from "./src/vite-plugins/componentTagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }: { mode: string }) => {
  const plugins: PluginOption[] = [react()];
  if (mode === "development") plugins.push(componentTagger() as PluginOption);

  return {
  server: {
    host: "::",
    port: 8080,
  },
  plugins,
  resolve: {
    alias: {
      "@": new URL("./src", import.meta.url).pathname,
    },
  },
  };
});
