import { lazy, Suspense, useLayoutEffect, useState } from 'react'
import { BrowserRouter, HashRouter, Link, Navigate, NavLink, Outlet, Route, Routes, useLocation, useNavigationType } from 'react-router-dom'
import { ArrowUp, ArrowUpRight, Moon, Sun } from 'lucide-react'
import Home from './Home'
import Projects from './Projects'
import { Missing } from './ui'
import './App.css'

const Blog = lazy(() => import('./Blog'))
const Article = lazy(() => import('./Article'))
const Resume = lazy(() => import('./Resume'))
const ProjectDetail = lazy(() => import('./ProjectDetail'))

const nav = [['/', '首页'], ['/projects', '项目'], ['/blog', '文章'], ['/resume', '简历']]

function ThemeSwitch() {
  const [light, setLight] = useState(() => document.documentElement.dataset.theme !== 'dark')
  const action = light ? '切换深色模式' : '切换浅色模式'
  function toggle() {
    const theme = light ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    setLight(!light)
    try { localStorage.setItem('theme', theme) } catch { /* Storage can be disabled. */ }
  }
  return (
    <button type="button" className="theme" aria-label={action} title={action} onClick={toggle}>
      {light ? <Moon size={20} /> : <Sun size={20} />}
    </button>
  )
}

// Mount with the route so a lazy page is on screen before we look up its anchors.
function PageScroll() {
  const { pathname, hash, key } = useLocation()
  const homeKey = pathname === '/' ? key : null
  const smooth = useNavigationType() === 'PUSH' && hash !== '' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  useLayoutEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView({ behavior: smooth ? 'smooth' : 'instant' })
    else window.scrollTo(0, 0)
  }, [pathname, hash, homeKey, smooth])
  return null
}

function Layout() {
  const { pathname, hash } = useLocation()
  const home = pathname === '/'
  if (home && ['#contrib', '#timeline', '#now', '#stack'].includes(hash)) {
    return <Navigate replace to={'/resume' + hash} />
  }

  return (
    <div className={home ? 'site home' : 'site'}>
      <a className="skip" href="#main" onClick={e => {
        e.preventDefault()
        document.getElementById('main')?.focus()
      }}>跳到主要内容</a>
      <header className="bar">
        <Link to="/" className="brand" aria-label="arookieofc 首页">
          <span>arookieofc</span><i aria-hidden="true" />
        </Link>
        <nav aria-label="网站导航">
          {nav.map(([to, label]) => <NavLink key={to} to={to}>{label}</NavLink>)}
        </nav>
        <Link className="contact-link" to="/#contact">联系我 <ArrowUpRight size={16} /></Link>
        <ThemeSwitch />
      </header>
      <main id="main" tabIndex={-1}>
        <Suspense fallback={<p className="wrap notice" role="status">加载中…</p>}>
          <PageScroll />
          <Outlet />
        </Suspense>
      </main>
      <footer className="wrap bottom">
        <span>© {new Date().getFullYear()} arookieofc</span>
        <button type="button" onClick={() => {
          window.scrollTo(0, 0)
          document.querySelector<HTMLAnchorElement>('.brand')?.focus()
        }}>回到顶部 <ArrowUp size={15} /></button>
      </footer>
    </div>
  )
}

// A relative build can be previewed from a static subfolder without server rewrites.
const Router = import.meta.env.BASE_URL === './' ? HashRouter : BrowserRouter

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="resume" element={<Resume />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:slug" element={<ProjectDetail />} />
          <Route path="blog" element={<Blog />} />
          <Route path="blog/category/:categorySlug" element={<Blog />} />
          <Route path="blog/:slug" element={<Article />} />
          <Route path="*" element={<Missing />} />
        </Route>
      </Routes>
    </Router>
  )
}
