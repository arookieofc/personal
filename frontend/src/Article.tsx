import { useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { MarkdownContent } from './MarkdownContent'
import { LoadingPosts } from './PostList'
import { postTitle, publicPath, usePosts } from './posts'
import { Back, Missing, NextLink, PageTitle } from './ui'
import './article.css'

function ArticleBody({ path }: { path: string }) {
  const [text, setText] = useState<string>()
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const controller = new AbortController()
    fetch(path, { signal: controller.signal, cache: 'no-cache' })
      .then(response => {
        if (!response.ok || response.headers.get('content-type')?.includes('text/html')) {
          throw new Error('Post unavailable')
        }
        return response.text()
      })
      .then(setText)
      .catch(() => { if (!controller.signal.aborted) setFailed(true) })
    return () => controller.abort()
  }, [path])

  if (failed) return <p className="feedback">正文加载失败。<button onClick={() => location.reload()}>重试</button></p>
  if (text === undefined) return <p className="feedback" role="status">正在加载正文…</p>
  return <MarkdownContent value={text} basePath={new URL(path, document.baseURI).pathname} />
}

export default function Article() {
  const { slug } = useParams()
  const { state } = useLocation()
  const { posts, failed } = usePosts()
  if (!posts) return <div className="wrap page"><LoadingPosts failed={failed} /></div>
  const index = posts.findIndex(p => p.slug === slug)
  const post = posts[index]
  if (!post) return <Missing message="找不到这篇文章" to="/blog" link="全部文章" />
  const next = posts[index + 1]
  const title = postTitle(post)
  const from = state?.from || '/blog'
  return (
    <article className="wrap narrow page reader">
      <PageTitle name={title} />
      <Back to={from}>{from === '/' ? '返回首页' : '返回文章列表'}</Back>
      <h1>{title}</h1>
      <div className="byline">
        <time dateTime={post.created_at}>{post.created_at}</time>
        {post.category && <Link to={'/blog/category/' + post.category.slug}>{post.category.name}</Link>}
        {post.tags.filter(tag => tag.name !== post.category?.name).map(tag => <span key={tag.id}>{tag.name}</span>)}
      </div>
      {post.cover_url && <img className="cover" src={publicPath(post.cover_url)} alt="" />}
      {post.content_path ? <ArticleBody path={publicPath(post.content_path)} key={post.slug} /> : <MarkdownContent value={post.content} />}
      {next && <NextLink to={'/blog/' + next.slug} label={postTitle(next)} />}
    </article>
  )
}
