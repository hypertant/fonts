import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "hypertant-fonts",
    compatibilityDate: "2026-12-11",
    entrypoint: "@tanstack/react-start/server-entry"
  }
});
