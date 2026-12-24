import { Link, useParams, useSearchParams } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import { PageTitle, Missing } from './ui'
import { PostList, LoadingPosts } from './PostList'
import { postTitle, usePosts } from './posts'

export default function Blog() {
  const { posts, failed } = usePosts()
  const { categorySlug } = useParams()
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const change = (q: string) => setParams(q ? { q } : {}, { replace: true })
  if (!posts) return <div className="wrap page"><LoadingPosts failed={failed} /></div>

  const groups = new Map<string, string>()
  for (const { category } of posts) {
    if (category) groups.set(category.slug, category.name)
  }
  if (categorySlug && !groups.has(categorySlug)) {
    return <Missing message="没有找到这个分类" to="/blog" link="全部文章" />
  }
  const term = query.trim().toLowerCase()
  const results = posts.filter(p => {
    if (categorySlug && p.category?.slug !== categorySlug) return false
    const keywords = [p.title, postTitle(p), p.summary, p.category?.name, ...p.tags.map(t => t.name)]
    return keywords.join(' ').toLowerCase().includes(term)
  })
  return (
    <div className="wrap page">
      <PageTitle name={categorySlug ? groups.get(categorySlug) : '文章'} />
      <div className="blog-head">
        <h1>文章 <span className="count" aria-live="polite">{results.length}</span></h1>
        <div className="search">
          <Search size={18} />
          <input aria-label="搜索文章" placeholder="搜索标题、摘要或标签" value={query} onChange={e => change(e.target.value)} />
          {query && <button aria-label="清空搜索" onClick={() => change('')}><X size={17} /></button>}
        </div>
      </div>
      <nav className="filters" aria-label="文章分类">
        {[[undefined, '全部'], ...groups].map(([slug, label]) => (
          <Link key={slug || 'all'} to={{ pathname: slug ? '/blog/category/' + slug : '/blog', search: params.toString() }}
            aria-current={categorySlug === slug ? 'page' : undefined}>{label}</Link>
        ))}
      </nav>
      {results.length ? <PostList items={results} /> : (
        <p className="feedback">没有匹配的文章。{query && <button onClick={() => change('')}>清空搜索</button>}</p>
      )}
    </div>
  )
}
