export default function Achievements() {
  return (
    <section id="achievements">
  <div className="section-wrap">
    <div className="section-eyebrow fade-up">Recognition</div>
    <h2 className="section-title fade-up">Achievements &<br /><span className="text-gradient">Milestones</span></h2>
    <div className="ach-grid">
      <div className="ach-card fade-up">
        <span className="ach-emoji">🏆</span>
        <div className="ach-title">Top 5 Finalist — GFG Hackathon</div>
        <div className="ach-desc">Competed against hundreds of teams in the GeeksforGeeks Hackathon, earning a Top 5 spot with an innovative solution that impressed the judging panel.</div>
      </div>
      <div className="ach-card fade-up" style={{ transitionDelay: "0.1s" }}>
        <span className="ach-emoji">🚀</span>
        <div className="ach-title">Full Stack ML Project Developer</div>
        <div className="ach-desc">Built and deployed two production-level Full Stack ML projects that integrate intelligent prediction systems with modern web applications.</div>
      </div>
      <div className="ach-card fade-up" style={{ transitionDelay: "0.2s" }}>
        <span className="ach-emoji">💻</span>
        <div className="ach-title">MERN Stack Developer</div>
        <div className="ach-desc">Developed proficiency in the complete MERN stack — MongoDB, Express.js, React.js, and Node.js — through hands-on project development and internship experience.</div>
      </div>
      <div className="ach-card fade-up" style={{ transitionDelay: "0.3s" }}>
        <span className="ach-emoji">📚</span>
        <div className="ach-title">Continuous Learner</div>
        <div className="ach-desc">Actively pursuing advanced skills in Deep Learning, System Design, and DSA — targeting 500+ problems while maintaining strong academic performance.</div>
      </div>
    </div>
  </div>
</section>
  )
}
