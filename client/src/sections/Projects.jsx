import { projects } from '../data.js'

export default function Projects() {
  return (
    <section id="projects">
      <div className="section-wrap">
        <div className="section-eyebrow fade-up">Featured Work</div>
        <h2 className="section-title fade-up">Projects That<br /><span className="text-gradient">Make an Impact</span></h2>
        <p className="section-desc fade-up">Full-stack applications integrated with machine learning — built to solve real-world challenges.</p>
        <div className="projects-grid" style={{ marginTop: '3rem' }}>
          {projects.map((p, i) => (
            <div className="project-card fade-up" style={{ transitionDelay: `${i * 0.15}s` }} key={p.title}>
              <div className="project-visual" style={i % 2 ? { background: 'linear-gradient(90deg,var(--secondary),var(--accent),var(--primary))' } : undefined}></div>
              <div className="project-header">
                <div className="project-num">{p.num}</div>
                <div className="project-subtitle">{p.subtitle}</div>
                <h3 className="project-title">{p.title}</h3>
                <p className="project-desc">{p.desc}</p>
                <ul className="project-features">
                  {p.features.map((f) => <li key={f}>{f}</li>)}
                </ul>
              </div>
              <div className="project-tech">
                {p.tech.map((t) => <span className="tech-badge" key={t}>{t}</span>)}
              </div>
              <div className="project-actions">
                {p.links.map((l, n) => (
                  <a key={l.label} href={l.href} className={`proj-btn ${n === 0 ? 'proj-btn-primary' : 'proj-btn-ghost'}`}
                    {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : { onClick: (e) => e.preventDefault() })}>
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
