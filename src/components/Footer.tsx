import { Link } from 'react-router-dom'
import { profile } from '../data/profile'

export default function Footer() {
  return (
    <footer className="no-print mt-16 border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 font-mono text-xs text-ink-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          © {new Date().getFullYear()} {profile.name} · 推荐算法 / 搜索算法 / AI 算法
        </div>
        <div className="flex items-center gap-4">
          <a href={`mailto:${profile.email}`} className="hover:text-ink">
            email
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-ink">
            github
          </a>
          <Link to="/resume" className="hover:text-ink">
            resume
          </Link>
        </div>
      </div>
    </footer>
  )
}
