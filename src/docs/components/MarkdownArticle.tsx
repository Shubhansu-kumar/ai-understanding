import ReactMarkdown from 'react-markdown'
import rehypeRaw from 'rehype-raw'
import remarkGfm from 'remark-gfm'
import { createMarkdownComponents } from '../lib/markdownComponents'

const markdownPlugins = [remarkGfm]
const rehypePlugins = [rehypeRaw]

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
        rehypePlugins={rehypePlugins}
        remarkPlugins={markdownPlugins}
      >
        {content}
      </ReactMarkdown>
    </article>
  )
}
