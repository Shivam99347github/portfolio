import { useEffect, useRef, useState } from 'react'
import { projects } from '../data.js'

const stats = [
  { target: 16, suffix: '+', label: 'Total Projects' },
  { target: 10, suffix: '', label: 'Freelance Projects' },
  { target: projects.length, suffix: '', label: 'Major Projects' },
  { target: 5, suffix: '', label: 'Top 5 Hackathon Finalist' },
  { target: 1, suffix: '+', label: 'Internships' },
  { target: 500, suffix: '+', label: 'DSA Problems Target' },
]

export default function Stats({ ready }) {
  const ref = useRef(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!ready) return
    let timer
    const obs = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      obs.disconnect()
      let step = 0
      timer = setInterval(() => {
        step += 1
        setProgress(step / 50)
        if (step >= 50) clearInterval(timer)
      }, 30)
    }, { threshold: 0.3 })
    obs.observe(ref.current)
    return () => {
      obs.disconnect()
      clearInterval(timer)
    }
  }, [ready])

  return (
    <section id="stats" ref={ref}>
      <div className="section-wrap">
        <div className="stats-grid">
          {stats.map((s, i) => (
            <div className="stat-card fade-up" style={{ transitionDelay: `${i * 0.1}s` }} key={s.label}>
              <div className="stat-num">{Math.round(s.target * progress)}{s.suffix}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
          <div className="stat-card fade-up" style={{ transitionDelay: '0.4s' }}>
            <div className="stat-num" style={{ fontSize: '1.75rem' }}>2023–27</div>
            <div className="stat-label">B.Tech Journey</div>
          </div>
        </div>
      </div>
    </section>
  )
}
