import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// Una zona con cambio de hora, para que las pruebas de noches no dependan del equipo.
process.env.TZ = "Europe/Madrid";

export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL(".", import.meta.url)) },
  },
  test: {
    environment: "jsdom",
    include: ["**/*.test.{ts,tsx}"],
    // En Windows, el modo por defecto falla si la terminal abre la carpeta como
    // «c:» en vez de «C:». Con vmThreads funciona en los dos casos.
    pool: "vmThreads",
  },
});
