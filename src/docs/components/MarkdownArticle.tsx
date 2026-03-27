import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { createMarkdownComponents } from '../lib/markdownComponents'

const markdownPlugins = [remarkGfm]

type MarkdownArticleProps = {
  className: string
  content: string
  sourcePath: string
}

export function MarkdownArticle({
  className,
  content,
  sourcePath,
}: MarkdownArticleProps) {
  return (
    <article className={className}>
      <ReactMarkdown
        components={createMarkdownComponents(sourcePath)}
        remarkPlugins={markdownPlugins}
      >
        {content}
      </ReactMarkdown>
    </article>
  )
}
