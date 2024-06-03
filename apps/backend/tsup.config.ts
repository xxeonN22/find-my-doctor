import { defineConfig, type Options } from "tsup";

export default defineConfig((options: Options) => ({
  entryPoints: ["src/index.ts"],
  entry: ["!src/api-doc.ts"],
  clean: true,
  format: ["cjs"],
  ...options,
}));
