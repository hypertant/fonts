import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "hypertant-fonts",
    compatibilityDate: "2026-12-10",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint: "@tanstack/react-start/server-entry",
    workersDev: false,
    domains: ["fonts.hypertant.com"],
    placement: {
      mode: "smart"
    },
    observability: {
      enabled: true,
      headSamplingRate: 1,
      logs: {
        enabled: true,
        invocationLogs: true
      },
      traces: {
        enabled: false
      }
    },
    env: {
      IMAGES: bindings.images({})
    }
  }
});
