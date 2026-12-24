import { useEffect, useState, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, Check, ChevronRight, Copy } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

export function PageTitle({ name }: { name?: string }) {
  useEffect(() => {
    document.title = name ? name + ' · arookieofc' : 'arookieofc'
  }, [name])
  return null
}

export function Back({ to, children }: { to: string; children: ReactNode }) {
  return <Link className="text-link" to={to}><ArrowLeft size={17} />{children}</Link>
}

export function SectionHeading({ to, title, label }: { to: string; title: string; label: string }) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      <Link className="text-link" to={to}>{label} <ArrowRight size={16} /></Link>
    </div>
  )
}

export function Missing({ message = '找不到这个页面', to = '/', link = '返回首页' }) {
  return (
    <section className="wrap narrow notice">
      <PageTitle name={message} />
      <h1>{message}</h1>
      <Back to={to}>{link}</Back>
    </section>
  )
}

export function CopyText({ value, children }: { value: string; children: ReactNode }) {
  const [result, setResult] = useState('')
  useEffect(() => {
    if (!result) return
    const timer = window.setTimeout(() => setResult(''), 2300)
    return () => window.clearTimeout(timer)
  }, [result])
  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      setResult('已复制')
    } catch {
      setResult('请手动复制')
    }
  }
  return (
    <div className="copy-text">
      {children}
      <button type="button" title={'复制 ' + value} aria-label={'复制 ' + value} onClick={copy}>
        {result === '已复制' ? <Check size={16} /> : <Copy size={16} />}
      </button>
      <span role="status">{result}</span>
    </div>
  )
}

export function NextLink({ to, label }: { to: string; label: string }) {
  const { state } = useLocation()
  return <Link className="next-link" to={to} state={state}><span>下一篇</span>{label}<ChevronRight size={18} /></Link>
}
