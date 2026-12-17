export default function Experience() {
  return (
    <section id="experience">
      <div className="section-wrap">
        <div className="section-eyebrow fade-up">Work Experience</div>
        <h2 className="section-title fade-up">Where I've <span className="text-gradient">Contributed</span></h2>
        <div className="exp-card fade-up">
          <div className="exp-timeline">
            <div className="exp-dot"></div>
            <div className="exp-line"></div>
          </div>
          <div className="exp-content">
            <div className="exp-role">Freelance Developer</div>
            <div className="exp-company">Self-employed</div>
            <p className="exp-desc">Completed 10 freelance projects, part of my overall experience of 16 projects.</p>
          </div>
        </div>
        <div className="exp-card fade-up">
          <div className="exp-timeline">
            <div className="exp-dot"></div>
            <div className="exp-line"></div>
          </div>
          <div className="exp-content">
            <div className="exp-role">Frontend Developer Intern</div>
            <div className="exp-company">Vault of Code (AICTE)</div>
            <div className="exp-period">June 2025 – July 2025</div>
            <p className="exp-desc">
              Worked as a Frontend Developer Intern at Vault of Code, an AICTE-recognized program, where I contributed to real-world web development projects. Built responsive UI components using React.js and modern CSS frameworks, collaborated with a cross-functional team, and gained hands-on experience in production-grade development workflows. Participated in code reviews, agile sprints, and daily standups — all while delivering polished frontend features under real deadlines.
            </p>
            <div className="exp-skills">
              <span className="exp-skill">React.js</span>
              <span className="exp-skill">JavaScript</span>
              <span className="exp-skill">HTML/CSS</span>
              <span className="exp-skill">Tailwind CSS</span>
              <span className="exp-skill">Git</span>
              <span className="exp-skill">UI Development</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
