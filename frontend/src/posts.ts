import { useEffect, useState } from 'react'
import type { Post } from './types'

let index: Promise<Post[]> | undefined

export function publicPath(path: string) {
  if (/^https?:\/\//i.test(path)) return path
  return import.meta.env.BASE_URL + path.replace(/^\//, '')
}

const archivedTitles: Record<string, string> = {
  'leetcode----第一题': 'LeetCode 1. 两数之和',
  'leetcode----第二题': 'LeetCode 2. 两数相加',
  'leetcode----第三题': 'LeetCode 3. 无重复字符的最长子串',
  '1323. 6 和 9 组成的最大数字': 'LeetCode 1323. 6 和 9 组成的最大数字',
}

export function postTitle({ title }: Post) {
  return archivedTitles[title] ?? title.replace(/-{3,}/g, ' · ').replace(/^rust/, 'Rust ').replace(/^leetcode\s*/i, 'LeetCode ').replace(/^KMP算法/, 'KMP 算法')
}

async function loadIndex() {
  const response = await fetch(publicPath('posts/posts-manifest.json'), { cache: 'no-cache' })
  if (!response.ok) throw new Error(String(response.status))
  const posts: Post[] = await response.json()
  return posts.filter(p => p.status === 'published')
    .sort((a, b) => b.created_at.localeCompare(a.created_at) || b.id - a.id)
}

export function usePosts() {
  const [posts, setPosts] = useState<Post[]>()
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    let active = true
    index ??= loadIndex()
    index.then(items => {
      if (active) setPosts(items)
    }).catch(() => {
      index = undefined
      if (active) setFailed(true)
    })
    return () => { active = false }
  }, [])
  return { posts, failed }
}
