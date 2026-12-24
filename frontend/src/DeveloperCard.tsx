import { useState, type PointerEvent } from 'react'
import { RotateCw, Terminal } from 'lucide-react'
import { publicPath } from './posts'
import './developerCard.css'

function tilt(event: PointerEvent<HTMLButtonElement>) {
  if (event.pointerType !== 'mouse') return
  const card = event.currentTarget
  const bounds = card.getBoundingClientRect()
  const x = (event.clientX - bounds.left) / bounds.width
  const y = (event.clientY - bounds.top) / bounds.height
  card.style.setProperty('--rx', (0.5 - y) * 13 + 'deg')
  card.style.setProperty('--ry', (x - 0.5) * 17 + 'deg')
  card.style.setProperty('--shine', (x * 125 - 15) + '%')
}

export default function DeveloperCard() {
  const [flipped, setFlipped] = useState(false)
  return (
    <button
      type="button"
      className="developer-card"
      aria-label={flipped ? '翻回头像' : '翻转名片，查看终端介绍'}
      aria-pressed={flipped}
      onClick={() => setFlipped(!flipped)}
      onPointerMove={tilt}
      onPointerLeave={e => {
        for (const prop of ['--rx', '--ry', '--shine']) e.currentTarget.style.removeProperty(prop)
      }}
    >
      <span className="card-tilt">
        <span className="card-rotate">
          <span className="card-face card-front" aria-hidden={flipped}>
            <span className="card-top">
              <span><Terminal size={16} /> Developer ID</span>
              <span>01 / 02</span>
            </span>
            <span className="card-photo">
              <img src={publicPath('avatar.jpg')} alt="arookieofc 戴着耳机在电脑前的插画" width="940" height="940" fetchPriority="high" />
              <i /><i />
            </span>
            <span className="card-credit">
              <span>
                <span className="signature">arookieofc</span>
                <span className="card-role">UNIXWIN / MAINTAINER</span>
              </span>
              <span className="barcode" />
            </span>
          </span>
          <span className="card-face card-back" aria-hidden={!flipped}>
            <span className="card-top">
              <span><Terminal size={16} /> niubash</span>
              <span>02 / 02</span>
            </span>
            <span className="mini-shell">
              <span><b>$</b> whoami</span>
              <span>arookieofc</span>
              <span><b>$</b> cat about.txt</span>
              <span>一个刚学会 C 语言的菜鸟</span>
              <span><b>$</b> ls ~/unixwin</span>
              <span>Niubash · WinuxCmd · rubash</span>
              <span><b>$</b> <i /></span>
            </span>
            <span className="card-credit">
              <img src={publicPath('favicon.svg')} width="54" height="40" alt="" />
              <span>~/arookieofc</span>
            </span>
          </span>
        </span>
      </span>
      <span className="flip-hint"><RotateCw size={14} /> 点击翻面</span>
    </button>
  )
}
