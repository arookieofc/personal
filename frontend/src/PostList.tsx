import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { postTitle } from './posts'
import type { Post } from './types'

export function PostList({ items }: { items: Post[] }) {
  const { pathname, search } = useLocation()
  return (
    <ul className="post-list">
      {items.map(post => (
        <li key={post.slug}>
          <Link to={'/blog/' + post.slug} state={{ from: pathname + search }}>
            <time dateTime={post.created_at}>{post.created_at.slice(0, 10).replaceAll('-', '.')}</time>
            <span className="post-title">{postTitle(post)}</span>
            <span className="post-category">{post.category?.name}</span>
            <ArrowUpRight size={17} />
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function LoadingPosts({ failed }: { failed: boolean }) {
  return <p className="feedback" role="status">{failed ? <>文章加载失败。<button onClick={() => location.reload()}>重试</button></> : '正在加载文章…'}</p>
}
