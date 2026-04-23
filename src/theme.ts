import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

const config = defineConfig({
  theme: {
    tokens: {
      colors: {
        gray: {
          50:  { value: '#f1ecff' },
          100: { value: '#d2c7ef' },
          200: { value: '#b2a3dd' },
          300: { value: '#937fce' },
          400: { value: '#755abf' },
          500: { value: '#553C9A' },
          600: { value: '#473281' },
          700: { value: '#33245e' },
          800: { value: '#1e143a' },
          900: { value: '#0b0519' },
        }
      }
    }
  }
});

export const system = createSystem(defaultConfig, config);