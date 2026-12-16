export default function About() {
  return (
    <section id="about">
  <div className="section-wrap">
    <div className="section-eyebrow fade-up">About Me</div>
    <h2 className="section-title fade-up">Passionate Developer,<br /><span className="text-gradient">Curious Learner</span></h2>
    <div className="about-grid">
      <div className="about-text fade-up">
        <p>Hi, I'm <strong>Shivam Kumar</strong> — a B.Tech Computer Science student at <strong>Roorkee Institute of Technology</strong> (2023–2027), deeply passionate about building technology that matters.</p>
        <p>My journey spans <strong>Full Stack Development</strong>, <strong>Machine Learning</strong>, and <strong>UI/UX design</strong>. I love taking a problem from ideation to deployment — whether that's a real-time web application or an AI-powered prediction system.</p>
        <p>I've worked as a <strong>Frontend Developer Intern at Vault of Code (AICTE)</strong>, competed as a Top 5 Finalist in a GFG Hackathon, and built two impactful ML-integrated full-stack projects that address real-world challenges.</p>
        <p>When I'm not coding, I'm solving DSA problems, exploring new tech stacks, and collaborating with others to build meaningful products. I believe in <strong>learning in public</strong> and growing through real experience.</p>
        <div className="about-highlights">
          <div className="highlight-item slide-in">
            <div className="hi-icon">🎓</div>
            <div>
              <div className="hi-text">B.Tech Computer Science</div>
              <div className="hi-sub">Roorkee Institute of Technology, 2023–2027</div>
            </div>
          </div>
          <div className="highlight-item slide-in" style={{ transitionDelay: "0.1s" }}>
            <div className="hi-icon">💼</div>
            <div>
              <div className="hi-text">Frontend Dev Intern — Vault of Code (AICTE)</div>
              <div className="hi-sub">June–July 2025</div>
            </div>
          </div>
          <div className="highlight-item slide-in" style={{ transitionDelay: "0.2s" }}>
            <div className="hi-icon">🏆</div>
            <div>
              <div className="hi-text">Top 5 Hackathon Finalist</div>
              <div className="hi-sub">GeeksforGeeks Hackathon</div>
            </div>
          </div>
          <div className="highlight-item slide-in" style={{ transitionDelay: "0.3s" }}>
            <div className="hi-icon">📍</div>
            <div>
              <div className="hi-text">Based in Roorkee, Uttarakhand</div>
              <div className="hi-sub">Open to remote & hybrid opportunities</div>
            </div>
          </div>
        </div>
      </div>
      <div className="about-img-col fade-in">
        <div className="about-card">
          <div style={{ fontSize: "0.75rem", fontWeight: "700", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text3)", marginBottom: "1rem" }}>Currently Working On</div>
          <div style={{ fontSize: "1rem", fontWeight: "700", marginBottom: "0.25rem" }}>Forest Fire Intelligence System</div>
          <div style={{ fontSize: "0.825rem", color: "var(--text2)", lineHeight: "1.6" }}>Full Stack ML platform for predicting forest fire risk using environmental data analysis</div>
          <div style={{ display: "flex", gap: "0.5rem", marginTop: "1rem", flexWrap: "wrap" }}>
            <span className="tech-badge">React</span><span className="tech-badge">Node.js</span><span className="tech-badge">ML</span>
          </div>
        </div>
        <div className="about-card">
          <div style={{ fontSize: "0.75rem", fontWeight: "700", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text3)", marginBottom: "1rem" }}>Learning Now</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "0.9rem", fontWeight: "600" }}>Advanced ML / Deep Learning</span>
              <span style={{ fontSize: "0.75rem", color: "var(--accent)", fontWeight: "600" }}>Active</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "0.9rem", fontWeight: "600" }}>System Design</span>
              <span style={{ fontSize: "0.75rem", color: "var(--primary)", fontWeight: "600" }}>In Progress</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "0.9rem", fontWeight: "600" }}>DSA — 500 Problems Target</span>
              <span style={{ fontSize: "0.75rem", color: "var(--secondary)", fontWeight: "600" }}>Ongoing</span>
            </div>
          </div>
        </div>
        <div className="about-card" style={{ background: "linear-gradient(135deg,rgba(99,102,241,0.1),rgba(6,182,212,0.05))" }}>
          <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>🚀</div>
          <div style={{ fontSize: "1rem", fontWeight: "700", marginBottom: "0.25rem" }}>Open to Opportunities</div>
          <div style={{ fontSize: "0.875rem", color: "var(--text2)" }}>Actively seeking internships in Full Stack Development, Machine Learning, and Software Engineering roles.</div>
        </div>
      </div>
    </div>
  </div>
</section>
  )
}
