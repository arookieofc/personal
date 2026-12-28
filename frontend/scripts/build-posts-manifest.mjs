import fs from 'node:fs'
import path from 'node:path'

const postsRoot = path.resolve('public/posts')
const outputPath = path.join(postsRoot, 'posts-manifest.json')

const categoryNames = {
  agent: 'Agent 工程',
  algorithms: '算法',
  'c-language': 'C 语言',
  'data-structures': '数据结构',
  distributed: '分布式系统',
  frontend: '前端',
  leetcode: 'LeetCode',
  rust: 'Rust',
}

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) return walk(full)
    return [full]
  })
}

function parseFrontmatter(content) {
  const header = content.match(/^---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/)
  if (!header) return { data: {}, body: content }
  const raw = header[1].trim()
  const body = content.slice(header[0].length).trimStart()
  const data = {}
  let currentKey = ''

  for (const line of raw.split(/\r?\n/)) {
    const keyValue = line.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/)
    if (keyValue) {
      currentKey = keyValue[1]
      const value = keyValue[2].trim()
      data[currentKey] = value || []
      continue
    }

    const arrayItem = line.match(/^\s+-\s*(.*)$/)
    if (arrayItem && currentKey) {
      if (!Array.isArray(data[currentKey])) data[currentKey] = []
      data[currentKey].push(unquote(arrayItem[1].trim()))
    }
  }

  return { data, body }
}

function unquote(value) {
  return value.replace(/^['"]|['"]$/g, '')
}

function titleFromBody(body, fallback) {
  return body.match(/^#\s+(.+)$/m)?.[1].trim() || fallback
}

function summaryFromBody(body, title) {
  const paragraphs = body
    .replace(/^ {0,3}(`{3,}|~{3,})[^\n]*\n[\s\S]*?^ {0,3}\1[ \t]*\r?$/gm, '')
    .replace(/!\[[^\]]*\]\([^)]+\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/<\/?[a-zA-Z][^>\n]*>/g, '')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => !/^[#>|<]/.test(line))
    .map((line) => line.replace(/^(?:[-+*]|\d+\.)\s+/, '').replace(/\*\*|`/g, '').trim())
    .filter((line) => line && line !== title && /[\p{L}]/u.test(line))
  const text = paragraphs.find((line) => line.length >= 20) || paragraphs[0] || ''
  const firstSentence = text.match(/^.{20,100}?[。！？]/u)?.[0]
  return firstSentence || (text.length > 100 ? `${text.slice(0, 100)}…` : text)
}

function dateFromContent(content, fallback = '') {
  return content.match(/\d{4}-\d{2}-\d{2}/)?.[0] || fallback
}

function slugify(value, fallback) {
  const ascii = value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

  if (ascii) return ascii
  return `${fallback}-${shortHash(value)}`
}

function shortHash(value) {
  let hash = 0
  for (const char of value) {
    hash = (hash * 31 + char.charCodeAt(0)) >>> 0
  }
  return hash.toString(36)
}

function publicPath(file) {
  const relative = path.relative(postsRoot, file).split(path.sep)
  return `/posts/${relative.map(encodeURIComponent).join('/')}`
}

const indexFiles = walk(postsRoot)
  .filter((file) => path.basename(file) === 'index.md')
  .sort()

const slugs = new Map()
const categories = new Map()
const tagsByName = new Map()
const posts = []
for (const file of indexFiles) {
  const content = fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '')
  const { data, body } = parseFrontmatter(content)
  if (unquote(String(data.status || 'published')) !== 'published') continue

  const index = posts.length
  const relativeParts = path.relative(postsRoot, file).split(path.sep)
  const categorySlug = relativeParts[0]
  const directoryName = relativeParts.at(-2) || `post-${index + 1}`
  const slug = unquote(String(data.slug || slugify(`${categorySlug}-${directoryName}`, `post-${index + 1}`)))
  if (slugs.has(slug)) {
    throw new Error(`Duplicate blog slug "${slug}": ${slugs.get(slug)} and ${file}. Set a unique slug in frontmatter.`)
  }
  slugs.set(slug, file)
  const title = unquote(String(data.title || titleFromBody(body, directoryName)))
  const categoryName = categoryNames[categorySlug] || categorySlug
  if (!categories.has(categorySlug)) {
    categories.set(categorySlug, { id: categories.size + 1, name: categoryName, slug: categorySlug })
  }
  const category = categories.get(categorySlug)
  const date = unquote(String(data.date || dateFromContent(content)))
  const tags = Array.isArray(data.tags) && data.tags.length > 0
    ? data.tags
    : [categoryName]

  posts.push({
    id: index + 1,
    title,
    slug,
    summary: data.summary ? unquote(String(data.summary)) : summaryFromBody(body, title),
    cover_url: unquote(String(data.cover_url || '')),
    content: '',
    content_path: publicPath(file),
    status: 'published',
    featured: data.featured == null ? index < 3 : unquote(String(data.featured)) === 'true',
    category_id: category.id,
    category,
    tags: [...new Set(tags)].map((name) => {
      if (!tagsByName.has(name)) {
        tagsByName.set(name, { id: tagsByName.size + 1, name, slug: slugify(name, 'tag') })
      }
      return tagsByName.get(name)
    }),
    published_at: date || null,
    created_at: date,
    updated_at: date,
  })
}

fs.writeFileSync(outputPath, `${JSON.stringify(posts, null, 2)}\n`)
console.log(`Generated ${path.relative(process.cwd(), outputPath)} with ${posts.length} posts.`)
