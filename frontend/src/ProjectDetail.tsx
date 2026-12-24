import { ArrowDown, ArrowUpRight, ChevronDown } from 'lucide-react'
import { useLocation, useParams } from 'react-router-dom'
import { projects, projectSlug, projectTitle, splitTechStack } from './siteContent'
import { projectCases, type ProjectDiagram } from './projectCases'
import { Back, CopyText, Missing, PageTitle } from './ui'
import './case.css'

const install = 'winget install --id Unixwin.Niubash'

function Diagram({ title, layers, relations }: ProjectDiagram) {
  return (
    <section>
      <h2>{title}</h2>
      <ol className="diagram">
        {layers.map((layer, i) => (
          <li key={layer.title}>
            <div>
              <strong>{layer.title}</strong>
              <span>{layer.items.map(node => <code key={node}>{node}</code>)}</span>
            </div>
            {i < layers.length - 1 && <small><ArrowDown size={16} />{relations[i]}</small>}
          </li>
        ))}
      </ol>
    </section>
  )
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const { state } = useLocation()
  const item = projects.find(p => projectSlug(p) === slug)
  if (!item) return <Missing message="找不到这个项目" to="/projects" link="全部项目" />
  const info = projectCases[item.name]
  const lists = [
    { name: '实现细节', intro: info.highlights.join(' · '), items: info.details },
    { name: '技术选择', items: info.decisions },
  ]
  const title = projectTitle(item)
  const from = state?.from || '/projects'
  return (
    <article className="wrap page narrow case">
      <PageTitle name={title} />
      <Back to={from}>{from === '/resume' ? '返回简历' : from === '/' ? '返回首页' : '全部项目'}</Back>
      <div className="project-lead">
        <div>
          <h1>{title}</h1>
          <p>{item.description}</p>
          <div className="languages">{splitTechStack(item.techStack).join(' · ')}</div>
        </div>
        {item.artwork && <img width="125" height="100" src={item.artwork} alt="" />}
      </div>
      <div className="actions">
        {item.repoUrl && <a className="action" target="_blank" rel="noreferrer" href={item.repoUrl}>
          {slug === 'winuxsh' ? '后续项目 Niubash' : 'GitHub 源码'} <ArrowUpRight size={16} />
        </a>}
        {item.url && <a className="action" target="_blank" rel="noreferrer" href={item.url}>
          {new URL(item.url).hostname} <ArrowUpRight size={16} />
        </a>}
        {slug === 'niubash' && <CopyText value={install}><code>{install}</code></CopyText>}
      </div>
      <section>
        <h2>{info.focus}</h2>
        <p>{info.challenge}</p><p>{info.solution}</p><p>{info.impact}</p>
      </section>
      {info.diagrams.map(diagram => <Diagram key={diagram.title} {...diagram} />)}
      {!!info.dataFlow.length && <section><h2>数据流</h2><ol className="flow">{info.dataFlow.map(step => <li key={step}>{step}</li>)}</ol></section>}
      {lists.map(list => list.items.length ? (
        <details key={list.name}>
          <summary>{list.name}<ChevronDown size={19} /></summary>
          {list.intro && <p>{list.intro}</p>}
          <ul>{list.items.map(text => <li key={text}>{text}</li>)}</ul>
        </details>
      ) : null)}
    </article>
  )
}
