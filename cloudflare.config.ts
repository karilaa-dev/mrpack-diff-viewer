import { defineConfig } from "cf/config"

export default defineConfig({
  worker: {
    name: "mrpack-diff",
    entrypoint: "./src/worker.ts",
    compatibilityDate: "2026-12-01",
    domains: ["mrpack-diff.karilaa.dev"],
    workersDev: false,
    previewUrls: false,
  },
})
