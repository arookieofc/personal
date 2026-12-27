import type { Element, Root } from 'hast'
import ReactMarkdown from 'react-markdown'
import rehypeHighlight from 'rehype-highlight'
import rehypeKatex from 'rehype-katex'
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import 'katex/dist/katex.min.css'

// remark-math marks math as code.math-inline / pre>code.math-display;
// let those classes survive sanitizing so rehype-katex can find them.
const sanitizeSchema = {
  ...defaultSchema,
  attributes: {
    ...defaultSchema.attributes,
    code: [...(defaultSchema.attributes?.code ?? []), ['className', 'math-inline', 'math-display', /^language-math$/]],
  },
}

function stripArticleShell(value: string) {
  let body = value.replace(/^\uFEFF/, '')
    .replace(/^---[ \t]*\r?\n[\s\S]*?\r?\n---[ \t]*(?:\r?\n|$)/, '')
    .trim()
  const heading = body.match(/^#[ \t]+([^\r\n]+)/)
  const title = heading?.[1].trim()
  if (heading) body = body.slice(heading[0].length).trimStart()

  // Only remove the specific two-line CSDN export header. Preserve normal blockquotes.
  const header = body.match(/^> 原创 [^\n]*?版权声明：([^\r\n]+?) GEO检测 · 编辑\r?\n> 文章链接：(https:\/\/blog\.csdn\.net\/[\w-]+\/article\/details\/\d+)\s*/)
  if (header) body = body.slice(header[0].length)
  const firstHeading = body.match(/^#{2,6}[ \t]+([^\r\n]+)/)
  if (title && firstHeading && firstHeading[1].replace(/\s/g, '') === title.replace(/\s/g, '')) {
    body = body.slice(firstHeading[0].length).trimStart()
  }
  return { body, attribution: header?.[1], source: header?.[2], title }
}

// The archive mixes exported image tags with HTML lessons. Only accept blocks
// made entirely of local images. Never parse arbitrary markup or copy styles.
function exportedImages(value: string): Element[] {
  const source = value.trim().replace(/^<div style="text-align:center;">(.*)<\/div>$/, '$1')
  if (!source) return []
  const tags = source.match(/<img\s[^>]*>/gi) ?? []
  const images: Element[] = []
  if (tags.join('') === source) {
    for (const tag of tags) {
      const src = tag.match(/\ssrc=["'](\.\/[\w-]+\.(?:png|jpe?g|webp|gif))["']/i)?.[1]
      if (!src) break
      const alt = tag.match(/\salt="([^"]*)"/i)?.[1] ?? ''
      images.push({ type: 'element', tagName: 'img', properties: { src, alt }, children: [] })
    }
    if (images.length === tags.length) return images
  }
  return [{ type: 'element', tagName: 'code', properties: {}, children: [{ type: 'text', value }] }]
}

function rehypeArchive() {
  function visit(node: Element | Root) {
    for (let i = node.children.length - 1; i >= 0; i--) {
      const child = node.children[i]
      if (child.type === 'raw') node.children.splice(i, 1, ...exportedImages(child.value))
      if (child.type === 'element') visit(child)
    }
  }
  return (tree: Root) => {
    visit(tree)
    // The page already has an h1. Some exported articles start as low as h4.
    const outline: number[] = []
    for (const node of tree.children) {
      if (node.type !== 'element' || !/^h[1-6]$/.test(node.tagName)) continue
      const level = Number(node.tagName[1])
      while (outline.length && outline[outline.length - 1] >= level) outline.pop()
      outline.push(level)
      node.tagName = `h${Math.min(outline.length + 1, 6)}`
    }
  }
}

export function MarkdownContent({ value, basePath }: { value: string; basePath?: string }) {
  const { body, attribution, source, title } = stripArticleShell(value)
  return (
    <div className="article-body">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeArchive, [rehypeSanitize, sanitizeSchema], rehypeKatex, rehypeHighlight]}
        components={{
          img: ({ src, alt }) => src && (
            <img
              src={resolveMarkdownUrl(src, basePath)}
              alt={alt && !/^[a-f0-9]{32}\.png$/i.test(alt) ? alt : `${title ?? '文章'}配图`}
              loading="lazy"
              decoding="async"
            />
          ),
        }}
      >
        {body}
      </ReactMarkdown>
      {source && (
        <p className="article-source">
          <small><a href={source}>CSDN 原文</a> · {attribution}</small>
        </p>
      )}
    </div>
  )
}

function resolveMarkdownUrl(src: string, basePath?: string) {
  if (!basePath || /^(?:[a-z]+:|\/|#)/i.test(src)) return src

  const url = new URL(src, new URL(basePath, 'https://local.invalid'))
  return url.pathname + url.search + url.hash
}
