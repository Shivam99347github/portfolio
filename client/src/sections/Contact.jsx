import ContactForm from '../components/ContactForm.jsx'

export default function Contact() {
  return (
    <section id="contact">
  <div className="section-wrap">
    <div className="section-eyebrow fade-up">Get In Touch</div>
    <h2 className="section-title fade-up">Let's Build Something<br /><span className="text-gradient">Together</span></h2>
    <div className="contact-wrap">
      <div className="contact-info fade-up">
        <h3>Open to Opportunities</h3>
        <p>Whether you have an internship role, a project to collaborate on, or just want to connect — I'd love to hear from you. I'm actively looking for opportunities in Full Stack Development and ML Engineering.</p>
        <div className="contact-details">
          <div className="contact-item">
            <div className="contact-icon">📧</div>
            <div>
              <div className="contact-lbl">Email</div>
              <div className="contact-val">shivamkashyap99347@gmail.com</div>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-icon">📱</div>
            <div>
              <div className="contact-lbl">Phone</div>
              <div className="contact-val">+91 9934786858</div>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-icon">📍</div>
            <div>
              <div className="contact-lbl">Location</div>
              <div className="contact-val">Roorkee, Uttarakhand, India</div>
            </div>
          </div>
        </div>
        <div style={{ background: "linear-gradient(135deg,rgba(99,102,241,0.08),rgba(6,182,212,0.05))", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: "1.5rem" }}>
          <div style={{ fontSize: "0.875rem", fontWeight: "700", color: "var(--text)", marginBottom: "0.5rem" }}>⚡ Response Time</div>
          <div style={{ fontSize: "0.85rem", color: "var(--text2)" }}>I typically respond within 24 hours. For urgent matters, email is the fastest way to reach me.</div>
        </div>
      </div>
      <ContactForm />
    </div>
  </div>
</section>
  )
}
