import type { projectCases } from './projectCases'

export type Category = { id: number; name: string; slug: string }
export type Tag = { id: number; name: string; slug: string }

export type Project = {
  id: number
  name: keyof typeof projectCases
  description: string
  url: string
  repoUrl: string
  techStack: string
  category: string
  artwork?: string
}

export type Post = {
  id: number
  title: string
  slug: string
  summary: string
  cover_url: string
  content: string
  content_path?: string
  status: 'draft' | 'published'
  featured: boolean
  category_id?: number | null
  category?: Category | null
  tags: Tag[]
  published_at?: string | null
  created_at: string
  updated_at: string
}
