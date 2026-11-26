import { profile } from '../data/profile'

// 各公司经历正文在构建期内联，不做运行时 fetch。
const bodies = import.meta.glob('../../content/jobs/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

export interface JobBody {
  id: string
  company: string
  org: string
  location: string
  period: string
  title: string
  grade: string
  body?: string
}

export const jobs: JobBody[] = profile.jobs.map((j) => ({
  ...j,
  body: bodies[`../../content/jobs/${j.id}.md`],
}))
