import { ArrowUpRight, Box, Braces, Layers, Terminal } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { projects, projectSlug, projectTitle, splitTechStack } from './siteContent'
import { PageTitle } from './ui'

const categories = [...new Set(projects.map(p => p.category))]
const icons = [Terminal, Braces, Layers, Box]

export default function Projects() {
  const [params, setParams] = useSearchParams()
  const selected = params.get('category') || ''
  const active = categories.includes(selected) ? selected : ''
  const list = projects.filter(item => !active || item.category === active)
  return (
    <div className="wrap page">
      <PageTitle name="项目" />
      <h1>项目 <span className="count">{list.length}</span></h1>
      <div className="filters" role="group" aria-label="项目类型">
        {['', ...categories].map(category => (
          <button key={category} aria-pressed={category === active} onClick={() => setParams(category ? { category } : {})}>{category || '全部'}</button>
        ))}
      </div>
      <ul className="project-list">
        {list.map(p => {
          const Icon = icons[categories.indexOf(p.category)] || Box
          return (
            <li key={p.id}>
              <Link to={'/projects/' + projectSlug(p)} state={{ from: '/projects' + (params.size ? '?' + params : '') }}>
                <span className="project-mark">
                  {p.artwork ? <img width="56" height="45" src={p.artwork} alt="" /> : <Icon size={23} />}
                </span>
                <div><h2>{projectTitle(p)}</h2><p>{p.description}</p></div>
                <span className="tech">{splitTechStack(p.techStack)[0]}</span>
                <ArrowUpRight size={19} />
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
