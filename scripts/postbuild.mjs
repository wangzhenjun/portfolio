// 构建后处理：GitHub Pages 的 SPA 深链回退。
// 访问 /portfolio/cases/xxx 时没有对应文件，Pages 会返回 404.html，
// 把 index.html 复制为 404.html，由前端路由接管渲染。
import { copyFileSync, existsSync } from 'node:fs'

const dist = new URL('../dist/', import.meta.url)
copyFileSync(new URL('index.html', dist), new URL('404.html', dist))

const nojekyll = existsSync(new URL('.nojekyll', dist))
console.log(`[postbuild] 404.html written, .nojekyll=${nojekyll}`)
if (!nojekyll) console.warn('[postbuild] 缺少 .nojekyll，请检查 public/ 目录')
