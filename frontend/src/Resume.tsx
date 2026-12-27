import { ArrowUpRight, Printer } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CONTACT_EMAIL, GITHUB_URL, awardCertificates, awards, experience, organizations, projects, projectSlug, projectTitle, recognition, resumeSkillGroups, timeline, upstream } from './siteContent'
import { publicPath } from './posts'
import { PageTitle } from './ui'
import './resume.css'

export default function Resume() {
  return (
    <article className="wrap page narrow resume">
      <PageTitle name="简历" />
      <div className="resume-title">
        <img className="portrait" src={publicPath('avatar.jpg')} alt="" width="76" height="76" />
        <div>
          <h1>arookieofc</h1>
          <p>全栈工程师 · 命令行工具与 AI 基础设施</p>
        </div>
        <button className="action" onClick={() => window.print()}><Printer size={17} />打印 / 保存 PDF</button>
      </div>
      <div className="contact-line">
        <a href={'mailto:' + CONTACT_EMAIL}>{CONTACT_EMAIL}</a>
        <a href={GITHUB_URL}>github.com/arookieofc</a>
      </div>
      <p id="now">我和团队一起维护 <a href="https://github.com/unixwin">unixwin</a> 的跨平台工具，也在把 Agent 工作台 ADE 从 Electron 迁到 Tauri。</p>
      <section id="timeline">
        <h2>开源经历</h2>
        {timeline.map(item => (
          <div className="experience" key={item.date}>
            <span>{item.date}</span>
            <div><h3>{item.title}</h3><p>{item.text}</p></div>
          </div>
        ))}
      </section>
      <section id="recognition">
        <h2>认可与履历</h2>
        <dl>
          {recognition.map(item => <div key={item}><dt>开源认可</dt><dd>{item}</dd></div>)}
          {experience.map(item => <div key={item.title}><dt>{item.title}</dt><dd>{item.text}</dd></div>)}
          <div><dt>竞赛获奖</dt><dd>{awards.join(' · ')}</dd></div>
        </dl>
      </section>
      <section id="stack">
        <h2>技术栈</h2>
        <dl>{resumeSkillGroups.map(group => (
          <div key={group.title}><dt>{group.title}</dt><dd>{group.items.join(' · ')}</dd></div>
        ))}</dl>
      </section>
      <section>
        <h2>代表项目</h2>
        <dl>{projects.slice(0, 5).map(p => (
          <div key={p.id}><dt><Link to={'/projects/' + projectSlug(p)} state={{ from: '/resume' }}>{projectTitle(p)} <ArrowUpRight size={14} /></Link></dt><dd>{p.description}</dd></div>
        ))}</dl>
      </section>
      <section id="contrib">
        <h2>组织与协作</h2>
        <div className="contact-line">
          {organizations.map(org => <a key={org} href={'https://github.com/' + org}>@{org}</a>)}
        </div>
        <dl className="upstream">{upstream.map(([repo, area]) => (
          <div key={repo}><dt><a href={'https://github.com/' + repo}>{repo} <ArrowUpRight size={14} /></a></dt><dd>{area}</dd></div>
        ))}</dl>
      </section>
      <section>
        <h2>竞赛获奖</h2>
        {[...awardCertificates].reverse().map(award => (
          <a className="award" key={award.date} href={publicPath(award.imageUrl)} target="_blank" rel="noreferrer">
            <img src={publicPath(award.imageUrl)} loading="lazy" alt="" width="72" height="54" />
            <div><h3>{award.title}</h3><p>{award.date} · {award.subtitle}</p></div>
            <ArrowUpRight size={18} />
          </a>
        ))}
      </section>
    </article>
  )
}
