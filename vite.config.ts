import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// base: "./" => rutas relativas, la página funciona en la raíz de un dominio o en un subdirectorio
// host: true => accesible desde el celular en la misma red (útil para probar el QR)
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
  server: { host: true },
  test: { environment: "node" },
});
