import { cpSync, existsSync, readFileSync } from 'node:fs'
import { join, resolve, sep } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

// A post owns its directory, including any images. Keep unpublished directories
// out of the build, while still copying shared resources at their original URLs.
const publishedAssets: Plugin = {
  name: 'published-assets',
  apply: 'build',
  writeBundle({ dir }) {
    const { publicDir } = this.environment.config
    if (!dir || !publicDir) return

    const root = resolve(publicDir)
    const posts = join(root, 'posts')
    const manifest: { content_path: string }[] = JSON.parse(
      readFileSync(join(posts, 'posts-manifest.json'), 'utf8'),
    )
    const published = new Set(manifest.map(post => join(root, decodeURIComponent(post.content_path))))
    cpSync(root, dir, {
      recursive: true,
      filter(source) {
        if (!source.startsWith(posts + sep)) return true
        const index = join(source, 'index.md')
        return published.has(index) || !existsSync(index)
      },
    })
  },
}

export default defineConfig({
  base: '/',
  build: { copyPublicDir: false },
  plugins: [react(), publishedAssets],
})
