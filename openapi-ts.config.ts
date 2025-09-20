import { defineConfig } from '@hey-api/openapi-ts'
console.log('Config loaded')

export default defineConfig({
  input: './openapi.json',
  output: {
    path: 'src/shared/api/generated',
  },
  plugins: [
    {
      name: '@hey-api/client-axios',
      runtimeConfigPath: './heyapi.config.ts',
    },
    '@hey-api/typescript',
    {
      asClass: false,
      name: '@hey-api/sdk',
    },
    '@tanstack/react-query',
  ],
})
