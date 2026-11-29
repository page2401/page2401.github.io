import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig, type Plugin } from 'vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

function shardedSiteSourcesPlugin(): Plugin {
  const shardsDir = path.resolve(__dirname, 'src/generated/sites')
  return {
    name: 'sharded-site-sources',
    configureServer(server) {
      server.middlewares.use('/data/sites/', (req, res, next) => {
        const cleanName = (req.url || '').split('?')[0].replace(/^\/+/, '')
        if (!cleanName.endsWith('.json') || cleanName.includes('..') || cleanName.includes('/')) {
          next()
          return
        }
        const target = path.join(shardsDir, cleanName)
        if (!fs.existsSync(target)) {
          next()
          return
        }
        res.setHeader('Content-Type', 'application/json; charset=utf-8')
        res.end(fs.readFileSync(target))
      })
    },
    closeBundle() {
      if (!fs.existsSync(shardsDir)) return
      const outDir = path.resolve(__dirname, 'dist/data/sites')
      fs.mkdirSync(outDir, { recursive: true })
      for (const f of fs.readdirSync(shardsDir)) {
        if (f.endsWith('.json')) {
          fs.copyFileSync(path.join(shardsDir, f), path.join(outDir, f))
        }
      }
    }
  }
}

export default defineConfig({
  base: '/',
  plugins: [shardedSiteSourcesPlugin()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    chunkSizeWarningLimit: 600,
    rolldownOptions: {
      input: {
        home: path.resolve(__dirname, 'index.html'),
        directory: path.resolve(__dirname, 'directory/index.html'),
        workbench: path.resolve(__dirname, 'workbench/index.html'),
        observatory: path.resolve(__dirname, 'observatory/index.html'),
        converter: path.resolve(__dirname, 'converter/index.html'),
        architecture: path.resolve(__dirname, 'architecture/index.html')
      },
      output: {
        manualChunks(id) {
          if (id.includes('core-data.json')) {
            return 'core-dataset'
          }
          if (id.includes('workbench-sites.json')) {
            return 'workbench-dataset'
          }
          if (id.includes('github-activity.json')) {
            return 'github-dataset'
          }
        }
      }
    }
  }
})
