import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Poster, slides } from './Poster.jsx'

const wrap = n => (n % slides.length + slides.length) % slides.length
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const edgeIntervalMs = 400

function roughEdge(depth) {
  const amount = depth * .5
  const points = []
  for (let side = 0; side < 4; side++) {
    for (let step = 0; step < 8; step++) {
      const t = step === 0 ? amount * .55 : step * 12.5
      const d = step === 0 ? amount * .55 : Math.random() * amount
      const [x,y] = [[t,d],[100-d,t],[100-t,100-d],[d,100-t]][side]
      points.push(x + '% ' + y + '%')
    }
  }
  return 'polygon(' + points.join(',') + ')'
}

function Frame({ color }) {
  const ref = useRef(null)
  useEffect(() => {
    const draw = () => {
      for (const path of ref.current.children) {
        const points = []
        for (let side = 0; side < 4; side++) {
          for (let i = 0; i < 6; i++) {
            const d = Math.random() * 10 - 5
            const t = i / 6
            points.push([[260*t,d],[260-d,416*t],[260*(1-t),416-d],[d,416*(1-t)]][side].join(','))
          }
        }
        path.setAttribute('points',points.join(' '))
      }
    }
    draw()
    if (reduced.matches) return
    const timer = setInterval(draw, edgeIntervalMs)
    return () => clearInterval(timer)
  }, [])
  return <svg ref={ref} className="frame" viewBox="0 0 260 416" stroke={color} aria-hidden="true">
    <polygon/><polygon/><polygon/>
  </svg>
}

export default function App() {
  const [light, setLight] = useState(() => {
    try { return localStorage.getItem('theme') === 'light' }
    catch { return false }
  })
  function toggleTheme() {
    setLight(!light)
    try { localStorage.setItem('theme', light ? 'dark' : 'light') }
    catch { /* Storage may be disabled. Keep the selection for this session. */ }
  }
  const [stacked, setStacked] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const stage = useRef(null)
  const position = useRef(0)
  const target = useRef(0)
  const [active,setActive] = useState(0)
  const [dragging,setDragging] = useState(false)

  const previousLayout = useRef(null)
  function toggleLayout() {
    const items = stage.current.querySelectorAll('.item, .print')
    previousLayout.current = reduced.matches ? null : Array.from(items, item => item.getBoundingClientRect())
    window.scrollTo(0, 0)
    position.current = target.current = Math.round(target.current)
    setStacked(!stacked)
    setDragging(false)
    setExpanded(false)
  }

  useLayoutEffect(() => {
    const root = stage.current
    if (stacked) {
      const cards = root.querySelectorAll("article")
      const draw = () => cards.forEach(card => { card.style.clipPath = roughEdge(1.35) })
      draw()
      if (reduced.matches) return
      const timer = setInterval(draw, edgeIntervalMs)
      return () => clearInterval(timer)
    }
    const items = [...root.querySelectorAll('.item')]
    let wasExpanded = false
    let drag, raf, lastTime = 0, current = 0, lastMask = -Infinity
    const spacing = () => items[0].offsetHeight * .68
    function render(time) {
      const dt = Math.min(50,time-lastTime)
      lastTime = time
      const delta = target.current - position.current
      position.current += drag || reduced.matches || Math.abs(delta)<.0005 ? delta : delta*(1-Math.exp(-dt/85))
      const nearest = Math.round(position.current)
      if (current !== nearest) {
        current = nearest
        setActive(wrap(nearest))
      }
      const expanded = root.dataset.expanded
      const refresh = time-lastMask >= edgeIntervalMs - 1 && (!reduced.matches || lastMask < 0)
      if (refresh) lastMask = time
      const gap = spacing()
      items.forEach((item,i) => {
        const distance = wrap(i-position.current+items.length/2)-items.length/2
        const abs = Math.abs(distance)
        item.style.setProperty("--side", Math.sign(distance))
        const scale = 1/(1+.28*abs)
        const x = gap*distance + Math.max(-1,Math.min(1,distance))*gap*.18
        item.style.transform = `translate3d(${x}px,0,0) scale(${scale})`
        const expandedCard = expanded === item.dataset.index && !!expanded
        if (i && (refresh || (item.classList.contains("project-card") && expanded !== wasExpanded))) {
          item.style.clipPath = roughEdge(expandedCard ? 2 : 2 + Math.min(17,abs*8))
        }
      })
      wasExpanded = expanded
      raf = requestAnimationFrame(render)
    }
    render(performance.now())
    function down(e) {
      if (e.button !== 0 || drag || e.target.closest('.project a, .project button')) return
      const trigger = e.target.closest('button.poster')
      const capture = trigger || root
      capture.setPointerCapture(e.pointerId)
      drag = { id:e.pointerId, x:e.clientX, time:e.timeStamp, speed:0, moved:0, index:e.target.closest('.item')?.dataset.index }
      drag.trigger = trigger
      drag.y = e.clientY
      target.current = position.current
      setDragging(true)
    }
    function move(e) {
      if (drag?.id !== e.pointerId) return
      const dx = drag.x-e.clientX
      const amount = dx / spacing()
      drag.moved += Math.abs(dx)
      if (drag.trigger && (drag.moved >= 5 || Math.abs(e.clientY - drag.y) >= 5)) {
        root.setPointerCapture(e.pointerId)
        drag.trigger = null
      }
      if (drag.moved > 8) setExpanded(false)
      drag.speed = .65*drag.speed + .35*amount/Math.max(8,e.timeStamp-drag.time)
      target.current += amount
      drag.x = e.clientX
      drag.time = e.timeStamp
    }
    function up(e) {
      if (e.type === 'lostpointercapture' && e.target !== root) return
      if (drag?.id !== e.pointerId) return
      if (drag.moved < 5 && drag.index != null && e.type==='pointerup') {
        const offset = wrap(Number(drag.index)-current+items.length/2)-items.length/2
        if (offset) setExpanded(false)
        target.current = current + offset
      } else {
        const speed = e.timeStamp-drag.time < 90 ? drag.speed : 0
        target.current = Math.round(target.current + Math.max(-3,Math.min(3,speed*145)))
      }
      drag = null
      setDragging(false)
    }
    let lastWheel = -Infinity
    function wheel(e) {
      if (drag || e.ctrlKey || e.timeStamp-lastWheel<300) return
      const delta = Math.abs(e.deltaX)>Math.abs(e.deltaY) ? e.deltaX : e.deltaY
      if (Math.abs(delta)<4) return
      const panel = e.target.closest('.project')
      if (panel && Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        const remaining = panel.scrollHeight - panel.clientHeight - panel.scrollTop
        if (delta > 0 ? remaining > 1 : panel.scrollTop > 1) return
      }
      setExpanded(false)
      lastWheel=e.timeStamp
      target.current += Math.sign(delta)
    }
    function key(e) {
      if (drag) return
      if (['Escape','ArrowLeft','ArrowRight','Home'].includes(e.key)) setExpanded(false)
      if (e.key==='ArrowLeft') target.current--
      if (e.key==='ArrowRight') target.current++
      if (e.key==='Home') target.current += wrap(-current+items.length/2)-items.length/2
    }
    const events = {pointerdown:down,pointermove:move,pointerup:up,pointercancel:up,lostpointercapture:up,wheel}
    for (const [name,fn] of Object.entries(events)) root.addEventListener(name,fn)
    window.addEventListener('keydown',key)
    return () => {
      cancelAnimationFrame(raf)
      for (const [name,fn] of Object.entries(events)) root.removeEventListener(name,fn)
      window.removeEventListener('keydown',key)
    }
  }, [stacked])

  useLayoutEffect(() => {
    const before = previousLayout.current
    previousLayout.current = null
    if (!before) return
    const items = [...stage.current.querySelectorAll('.item, .print')]
    const after = items.map(item => item.getBoundingClientRect())
    const visible = rect => rect.bottom > 0 && rect.top < innerHeight && rect.right > 0 && rect.left < innerWidth
    const animations = []
    items.forEach((item, i) => {
      const from = before[i], to = after[i]
      if (!visible(to)) return
      // Limit travel for cards that started far down the page.
      const dx = from.left + from.width/2 - to.left - to.width/2
      const dy = from.top + from.height/2 - to.top - to.height/2
      const onScreen = visible(from)
      const travel = onScreen ? 1 : Math.min(1, 160 / Math.hypot(dx, dy))
      const base = item.style.transform
      const scale = onScreen ? Math.min(1.12, from.width/to.width) : .78
      const start = `translate(${dx*travel}px, ${dy*travel}px) ${base} scale(${scale})`
      animations.push(item.animate([
        { transform:start, opacity:onScreen ? .85 : 0 },
        { transform:base || 'none', opacity:1 }
      ], {
        duration:580, delay:animations.length*45, fill:'backwards',
        easing:'cubic-bezier(.22,.8,.25,1)'
      }))
    })
    const cancel = () => animations.forEach(animation => animation.cancel())
    const events = ['pointerdown','wheel','keydown']
    events.forEach(type => window.addEventListener(type, cancel, {once:true}))
    return () => {
      cancel()
      events.forEach(type => window.removeEventListener(type, cancel))
    }
  }, [stacked])

  const [label,color] = slides[active]
  return (
    <div className={light ? 'site light' : 'site'}>
    <div className="toolbar">
    <nav className="profiles" aria-label="CV and profiles">
      <a href="/pdfs/Faraz%20Khalid%20CV.pdf" target="_blank" rel="noopener noreferrer">CV</a>
      <a href="https://www.linkedin.com/in/faraz-khalid2002/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      <a href="https://github.com/farazovo" target="_blank" rel="noopener noreferrer">GitHub</a>
    </nav>
    <button className="view-toggle" aria-pressed={stacked} onClick={toggleLayout}>
      {stacked ? "Collapse all" : "Expand all"}
      <span aria-hidden="true">{stacked ? "−" : "+"}</span>
    </button>
    <button className="theme" role="switch" aria-label="Light mode" aria-checked={light}
      onClick={toggleTheme} title={light ? 'Switch to dark mode' : 'Switch to light mode'}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z" />
      </svg>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2" />
      </svg>
    </button>
    </div>
    <main key={String(stacked)} data-expanded={expanded || undefined} ref={stage} className={stacked ? "stack" : expanded ? "expanded" : dragging ? "dragging" : ""} aria-label={stacked ? "All cards" : "Portfolio carousel. Drag or use the arrow keys."}>
      {slides.map(([name,ink,project],i) => i === 0 ?
        <header className="item intro" key={name} data-index={i}>
          <h1>Faraz Khalid</h1><p>Full-Stack Software Developer</p>
        </header> : project ?
        <article key={name} className={expanded === i ? "item project-card open" : "item project-card"} data-index={i}>
          {!stacked && <button className="poster" data-index={i} style={{background:ink}}
            aria-expanded={expanded === i} aria-label={`View ${name} details`}
            onClick={() => {
              target.current += wrap(i - Math.round(target.current) + slides.length/2) - slides.length/2
              setExpanded(i)
            }}>
            <Poster index={i}/>
          </button>}
          {(stacked || expanded === i) && (
            <section className="project" style={{'--card-color':ink}} aria-labelledby={`title-${i}`}>
              <header>
                <span>
                  {project.employerUrl ? (
                    <a href={project.employerUrl} target="_blank" rel="noopener noreferrer">{project.type} ↗</a>
                  ) : project.type} / {String(i).padStart(3,'0')}
                </span>
                {!stacked && <button aria-label="Close project" onClick={() => setExpanded(false)}>×</button>}
              </header>
              <h2 id={`title-${i}`}>{project.institution ?? name}</h2>
              {project.subtitle && <p>{project.subtitle}
                {project.dates && <small className="dates">{project.dates}</small>}
              </p>}
              <div className="details">
                {project.dissertation && <h3>Dissertation<em>{project.dissertation}</em></h3>}
                {project.skills ? <dl className="skills">
                  {project.skills.map(([category, tools]) => (
                    <div key={category}>
                      <dt>{category}</dt>
                      <dd>{tools}</dd>
                    </div>
                  ))}
                </dl> : <ul>
                  {project.points.map(point => <li key={point}>{point}</li>)}
                </ul>}
              </div>
              {project.aLevels && <div className="qualifications"><strong>A levels</strong> {project.aLevels}</div>}
              {project.links && <nav>
                {project.links.map(([label, url]) => (
                  <a key={label} href={url} target="_blank" rel="noopener noreferrer">{label} ↗</a>
                ))}
              </nav>}
            </section>
          )}
        </article> : stacked ?
        <article className="print" key={name} style={{background:ink}}>
          <div>
            <small>Poster / {String(i).padStart(3,"0")}</small>
            <h2>{name}</h2>
          </div>
          <Poster index={i}/>
        </article> :
        <div className="item poster" key={name} data-index={i} style={{background:ink}} aria-hidden="true">
          <Poster index={i}/>
        </div>
      )}
      {!stacked && !expanded && active !== 0 && <Frame color={light && active === 1 ? '#1b1831' : color}/>}
      <footer data-index={active} aria-live="polite" style={{color:dragging && !light ? color : 'inherit'}}>
        {!stacked && !expanded && active !== 0 && <>{label}<br/><span>→</span> {String(active).padStart(3,'0')}</>}
      </footer>
    </main>

    </div>
  )
}







