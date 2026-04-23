import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="section-container footer-inner">
        <div className="footer-logo">
          <span className="logo-bracket">&lt;</span>AA<span className="logo-bracket">/&gt;</span>
        </div>
        <p className="footer-copy">
          © {new Date().getFullYear()} Ahmed Ali. Built with React & ❤️
        </p>
        <div className="footer-links">
          <a href="https://github.com/ahmedxali84" target="_blank" rel="noreferrer">GitHub</a>
          <a href="mailto:codifyx100@gmail.com">Email</a>
          <a href="#hero">Top ↑</a>
        </div>
      </div>
    </footer>
  );
}
