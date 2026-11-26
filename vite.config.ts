import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages 项目站点部署在 https://<user>.github.io/portfolio/ 下，
// 必须设置 base，否则 /assets/* 全部 404。
export default defineConfig({
  base: process.env.BASE_PATH ?? '/portfolio/',
  plugins: [react(), tailwindcss()],
})
