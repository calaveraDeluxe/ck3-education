import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import sharedConfigs from "@calaveradeluxe/eslint-config-shared";

const config = defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [sharedConfigs.typescript, sharedConfigs.react],
    languageOptions: {
      globals: { ...globals.browser },
    },
  },
]);

export default config;
