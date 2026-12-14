import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { prepareImages } from "./scripts/prepare-images.mjs";

export default defineConfig(async ({ isPreview }) => {
  if (!isPreview) await prepareImages();
  return { plugins: [react()], server: { host: "127.0.0.1" } };
});
