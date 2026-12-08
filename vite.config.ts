import { defineConfig } from 'vite'

import { tanstackStart } from '@tanstack/react-start/plugin/vite'

import viteReact from '@vitejs/plugin-react'

export default defineConfig(async ({ mode }) => {
  if (mode === 'worker') {
    const { cloudflare } = await import('@cloudflare/vite-plugin')

    return {
      resolve: { tsconfigPaths: true },
      plugins: [
        cloudflare({ viteEnvironment: { name: 'ssr' } }),
        tanstackStart(),
        viteReact(),
      ],
      environments: {
        client: { build: { outDir: 'dist-worker/client' } },
        ssr: { build: { outDir: 'dist-worker/server' } },
      },
    }
  }

  return {
    resolve: { tsconfigPaths: true },
    plugins: [tanstackStart(), viteReact()],
  }
})