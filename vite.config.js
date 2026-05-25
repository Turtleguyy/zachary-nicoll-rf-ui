import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";
import path from "path";

/** ES module <script src> is blocked on file://; emit a classic script tag instead. */
function classicScriptForFileProtocol() {
  return {
    name: "classic-script-for-file-protocol",
    apply: "build",
    transformIndexHtml(html) {
      return html
        .replace(
          /<script type="module" crossorigin src="([^"]+)"><\/script>/,
          '<script defer src="$1"></script>',
        )
        .replace(/ crossorigin/g, "");
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ command }) => {
  const isBuild = command === "build";

  return {
    // Dev: "/" so /logo.png works on nested routes. Build: "./" for file:// open.
    base: isBuild ? "./" : "/",
    plugins: [react(), svgr(), classicScriptForFileProtocol()],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
    define: isBuild
      ? {
          "import.meta.env.BASE_URL": JSON.stringify("./"),
        }
      : undefined,
    build: {
      outDir: "build",
      cssCodeSplit: false,
      modulePreload: false,
      rollupOptions: {
        output: {
          format: "iife",
          name: "RfApp",
          inlineDynamicImports: true,
          entryFileNames: "assets/app.js",
          assetFileNames: "assets/app.[ext]",
        },
      },
    },
  };
});
