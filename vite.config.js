// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
    const isDev = mode === "development";

    return {
        plugins: [react()],
        server: {
            host: "0.0.0.0",
            port: 5173,
            // En desarrollo aceptamos cualquier dominio (ngrok, cloudflare tunnel, IP pública, etc.)
            allowedHosts: isDev
                ? [
                      "1473f4a78273.ngrok-free.app",
                      "cold-radios-cry.loca.lt",
                      "188.92.252.230",
                  ]
                : [],
            // Opcional: para que no cambie el puerto si está ocupado
            // strictPort: true,
        },
        preview: {
            host: "0.0.0.0",
            port: 5173,
            // En preview/producción NO permitir todos los hosts por seguridad
            allowedHosts: [], // añade aquí dominios concretos si hace falta
        },
    };
});
