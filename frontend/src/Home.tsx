import { ArrowDown, ArrowDownRight, ArrowUpRight, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import DeveloperCard from './DeveloperCard'
import { awardCertificates, awards, CONTACT_EMAIL, experience, featured, GITHUB_URL, metrics, projectSlug, projectTitle, recognition, recognitionCards, upstream } from './siteContent'
import { CopyText, PageTitle, SectionHeading } from './ui'
import { LoadingPosts, PostList } from './PostList'
import { publicPath, usePosts } from './posts'
import './home.css'

function CircuitFrame() {
  return (
    <div className="circuit" aria-hidden="true">
      {['nw', 'ne', 'sw', 'se'].map(corner => (
        <svg key={corner} className={corner} viewBox="0 0 180 122" fill="none" stroke="currentColor">
          <path d="M0 8h16M8 0v16M20 99V42l22-22h102M27 88V46l19-19h49M34 73V50l16-16h22M41 61v-7l13-13h9" />
          <path d="M12 74h8m-5-7h5m-5-7h5m-5-7h5M70 12v8m7-5v5m7-5v5m7-5v5m7-8v8" />
          <path stroke="var(--signal)" d="M19 51v15M110 19h16" />
          <circle cx="20" cy="102" r="2.5" /><circle cx="147" cy="20" r="2.5" />
          <circle cx="27" cy="90" r="1.6" /><circle cx="97" cy="27" r="1.6" />
          <path strokeDasharray="1 5" d="M8 86v31M157 20h23" />
        </svg>
      ))}
    </div>
  )
}

function Intro() {
  return (
    <section className="hero" aria-label="自我介绍">
      <CircuitFrame />
      <div className="hero-grid">
        <div className="hero-content">
          <div className="eyebrow">Systems &amp; AI Infrastructure <span>/</span> unixwin 联合创始人</div>
          <h1>arookieofc<span aria-hidden="true">.</span></h1>
          <p>专注 Windows 底层 POSIX 生态、openidea 维护<br />与本地优先的 AI Agent 工具链。</p>
          <div className="hero-links">
            <a className="github" href={GITHUB_URL} target="_blank" rel="noreferrer">
              <svg viewBox="0 0 16 16" width="19" height="19" fill="currentColor" aria-hidden="true">
              <path d="M8 0C3.58 0 0 3.58 0 8a8 8 0 0 0 5.47 7.59c.4.07.55-.17.55-.38v-1.49c-2.23.49-2.7-1.07-2.7-1.07-.36-.92-.89-1.17-.89-1.17-.72-.5.06-.49.06-.49.8.05 1.22.82 1.22.82.71 1.22 1.86.86 2.32.66.07-.52.28-.87.51-1.07-1.78-.2-3.65-.89-3.65-3.96 0-.87.31-1.59.82-2.15-.08-.2-.35-1.02.08-2.12 0 0 .67-.22 2.2.82a7.68 7.68 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.17 1.92.09 2.12.51.56.82 1.28.82 2.15 0 3.08-1.88 3.75-3.66 3.95.29.25.54.74.54 1.5v2.32c0 .21.15.46.55.38A8 8 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
            </svg>
              GitHub <ArrowUpRight size={17} />
            </a>
            <Link to="/#projects">浏览项目 <ArrowDownRight size={18} /></Link>
          </div>
        </div>
        <DeveloperCard />
      </div>
      <Link className="scroll-link" to="/#about" aria-label="继续浏览个人介绍">
        <ArrowDown size={15} /> Scroll
      </Link>
    </section>
  )
}

function Profile() {
  return (
    <section id="about" className="profile-section home-section">
      <div>
        <h2>About me<span>.</span></h2>
        <p>arookieofc，最初的意思是「一个刚学会 C 语言的菜鸟」。</p>
        <p>我在重庆理工大学，联合创立了 <a href="https://github.com/unixwin">unixwin</a>，和伙伴一起做 Niubash，让 Bash 脚本在 Windows 上也能原生运行。</p>
        <Link to="/resume" className="text-link">查看简历 <ArrowUpRight size={17} /></Link>
      </div>
      <div className="contributions">
        <h3>开源协作<span>OPEN SOURCE</span></h3>
        {upstream.map(([repo, area]) => (
          <a key={repo} href={'https://github.com/' + repo} target="_blank" rel="noreferrer">
            <img className="org-icon" src={publicPath(`/icons/${repo.split('/')[0]}.png`)} alt="" loading="lazy" width="28" height="28" />
            {repo} <span>{area}</span> <ArrowUpRight size={16} />
          </a>
        ))}
      </div>
    </section>
  )
}

function Metrics() {
  return (
    <section className="home-section metrics-section" aria-label="关键数据">
      <div className="metrics">
        {metrics.map(metric => (
          <a key={metric.value} href={metric.href} target="_blank" rel="noreferrer">
            <strong>{metric.value}</strong>
            <span>{metric.label}</span>
            <small>{metric.note}</small>
          </a>
        ))}
      </div>
    </section>
  )
}

function Recognition() {
  return (
    <section className="home-section recognition-section" id="recognition">
      <SectionHeading title="认可与履历" label="完整简历" to="/resume" />
      <div className="recognition-cards">
        {recognitionCards.map(card => (
          <a key={card.title} href={publicPath(card.imageUrl)} target="_blank" rel="noreferrer">
            <img src={publicPath(card.imageUrl)} loading="lazy" alt={card.alt} />
            <strong>{card.title}</strong>
            <span>{card.text}</span>
          </a>
        ))}
        <div className="recognition-quote">
          <p>「你展现出的 AI 驱动能力及实际创造成果，让我们印象深刻。恭喜你正式入选 Xiaomi MiMo Orbit-百万亿 Token 创造者激励计划！」</p>
          <strong>Xiaomi MiMo Orbit</strong>
          <span>入选计划成员（2026）· 入选邮件原文</span>
        </div>
      </div>
      <div className="recognition-grid">
        <div>
          <h3>开源认可<span>RECOGNITION</span></h3>
          <ul>{recognition.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
        <div>
          <h3>工程履历<span>EXPERIENCE</span></h3>
          <ul>
            {experience.map(item => <li key={item.title}><strong>{item.title}</strong> — {item.text}</li>)}
            <li>{awards.join(' · ')}</li>
          </ul>
          <div className="award-thumbs">
            {[...awardCertificates].reverse().map(award => (
              <a key={award.date} href={publicPath(award.imageUrl)} target="_blank" rel="noreferrer" title={award.title}>
                <img src={publicPath(award.imageUrl)} loading="lazy" alt={award.title} />
                <span>{award.title}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  const { posts, failed } = usePosts()
  return (
    <>
      <PageTitle />
      <Intro />
      <div className="wrap home-body">
        <Metrics />
        <Profile />
        <section className="home-section" id="projects">
          <SectionHeading title="精选项目" label="全部项目" to="/projects" />
          <div className="features">
            {featured.map((project, i) => (
              <Link key={project.id} state={{ from: '/' }} className={'feature ' + projectSlug(project)} to={'/projects/' + projectSlug(project)}>
                <span className="ordinal">0{i + 1}</span>
                <div>
                  <h3>{projectTitle(project)}</h3>
                  <p>{project.description}</p>
                </div>
                <img width="100" height="80" src={project.artwork} alt="" />
                <ArrowUpRight size={26} />
              </Link>
            ))}
          </div>
        </section>
        <Recognition />
        <section className="home-section" id="writing" aria-busy={!posts && !failed}>
          <SectionHeading title="最近文章" label="全部文章" to="/blog" />
          {posts ? <PostList items={posts.slice(0, 4)} /> : <LoadingPosts failed={failed} />}
        </section>
        <section className="home-section contact" id="contact">
          <h2>Get in touch<span>.</span></h2>
          <CopyText value={CONTACT_EMAIL}>
            <a href={'mailto:' + CONTACT_EMAIL}><Mail size={19} />{CONTACT_EMAIL}</a>
          </CopyText>
        </section>
      </div>
    </>
  )
}
