import { marked } from 'marked'

export function renderMarkdown(src: string | undefined): string {
  if (!src) return ''
  return marked.parse(src, { gfm: true, async: false }) as string
}

export function Markdown({ src, missing }: { src: string | undefined; missing: string }) {
  if (!src) {
    return (
      <div className="rounded-md border border-warn/40 bg-warn-soft px-4 py-3 font-mono text-sm text-warn">
        内容缺失：未找到 {missing}。请检查该文件是否存在，以及 slug 是否匹配。
      </div>
    )
  }
  return <div className="md-body" dangerouslySetInnerHTML={{ __html: renderMarkdown(src) }} />
}
