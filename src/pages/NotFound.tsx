import { Link } from 'react-router-dom'
import PageShell from '../components/PageShell'

export default function NotFound() {
  return (
    <PageShell>
      <div className="py-20">
        <div className="font-mono text-xs text-accent">404</div>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink">页面不存在</h1>
        <p className="mt-3 text-sm text-ink-2">你访问的路径没有对应内容，可能链接已变更。</p>
        <div className="mt-6 flex gap-3">
          <Link to="/" className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white hover:opacity-90">
            返回首页
          </Link>
          <Link
            to="/cases"
            className="rounded-md border border-line-strong bg-card px-4 py-2 text-sm text-ink hover:border-ink"
          >
            查看案例
          </Link>
        </div>
      </div>
    </PageShell>
  )
}
