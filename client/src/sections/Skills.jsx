import { useState } from 'react'
import { skills } from '../data.js'

const tabs = [['all', 'All'], ['frontend', 'Frontend'], ['backend', 'Backend'], ['ml', 'Machine Learning'], ['database', 'Database'], ['tools', 'Tools']]

export default function Skills() {
  const [active, setActive] = useState('all')

  return (
    <section id="skills">
      <div className="section-wrap">
        <div className="section-eyebrow fade-up">Technical Skills</div>
        <h2 className="section-title fade-up">Tools & Technologies<br /><span className="text-gradient">I Work With</span></h2>
        <p className="section-desc fade-up">A curated set of technologies I've used to build real projects and solve real problems.</p>
        <div className="skills-wrap">
          <div className="skills-tabs">
            {tabs.map(([key, label]) => (
              <button key={key} className={`skill-tab ${active === key ? 'active' : ''}`} onClick={() => setActive(key)}>{label}</button>
            ))}
          </div>
          <div className="skills-grid" id="skillsGrid">
            {skills.map((s) => (
              <div className="skill-card fade-up" key={s.name} style={{ display: active === 'all' || active === s.cat ? undefined : 'none' }}>
                <div className="skill-icon">{s.icon}</div>
                <div className="skill-name">{s.name}</div>
                <div className="skill-bar"><div className="skill-fill" data-width={s.level}></div></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
