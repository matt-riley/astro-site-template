import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "mysite",
    compatibilityDate: "2026-02-26",
  },
});
