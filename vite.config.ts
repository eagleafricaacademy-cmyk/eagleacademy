import { defineConfig } from 'vite'
import type { PluginOption } from 'vite'

import { tanstackStart } from '@tanstack/react-start/plugin/vite'

import viteReact from '@vitejs/plugin-react'

export default defineConfig(async ({ mode }) => {
  if (mode === 'worker') {
    // The Workers plugin builds the TanStack Start server as a Worker. It is
    // loaded in a guarded way so a missing install cannot stop the build from
    // producing dist-worker at all.
    const plugins: PluginOption[] = []

    try {
      const { cloudflare } = await import('@cloudflare/vite-plugin')

      plugins.push(cloudflare({ viteEnvironment: { name: 'ssr' } }))
    } catch {
      // Not installed here: fall through and build with the standard plugins.
    }

    plugins.push(tanstackStart(), viteReact())

    return {
      resolve: { tsconfigPaths: true },
      plugins,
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