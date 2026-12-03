import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const githubRepo = process.env.GITHUB_REPOSITORY
const repoName = githubRepo?.split('/')[1]
const base =
  repoName && !repoName.endsWith('.github.io') ? `/${repoName}/` : '/'

// https://vite.dev/config/
export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
})
