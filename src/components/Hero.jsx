import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FiGithub, FiMail, FiPhone, FiMapPin, FiArrowDown } from 'react-icons/fi';
import ahmedImg from '../assets/ahmed.png';
import ThreeCanvas from './ThreeCanvas';
import './Hero.css';

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <ThreeCanvas />
      <div className="hero-glow hero-glow-1" />
      <div className="hero-glow hero-glow-2" />


      <div className="hero-content section-container">
        <div className="hero-left">
          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="badge-dot" />
            Available for opportunities
          </motion.div>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            Hi, I'm <span className="hero-name">Ahmed Ali</span>
          </motion.h1>

          <motion.div
            className="hero-typed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
          >
            <TypeAnimation
              sequence={[
                'AI Engineer', 2000,
                'Machine Learning Engineer', 2000,
                'Full Stack Developer', 2000,
                'Data Scientist', 2000,
                'Founder of TechFlix AI', 2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="typed-text"
            />
          </motion.div>

          <motion.p
            className="hero-desc"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            Passionate about developing innovative AI solutions, intelligent agents, and
            data-driven applications. Building the future with code, creativity, and conviction.
          </motion.p>

          <motion.div
            className="hero-meta"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85 }}
          >
            <span className="meta-item"><FiMapPin size={14} /> Karachi, Pakistan</span>
            <span className="meta-item"><span className="cgpa-badge">CGPA 3.5/4.0</span></span>
          </motion.div>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
          >
            <a href="#projects" className="btn-primary">
              View Projects
              <span className="btn-arrow">→</span>
            </a>
            <a href="mailto:codifyx100@gmail.com" className="btn-secondary">
              <FiMail size={16} />
              Get in Touch
            </a>
          </motion.div>

          <motion.div
            className="hero-socials"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            <a href="https://github.com/ahmedxali84" target="_blank" rel="noreferrer" className="social-link" aria-label="GitHub">
              <FiGithub size={20} />
            </a>
            <a href="mailto:codifyx100@gmail.com" className="social-link" aria-label="Email">
              <FiMail size={20} />
            </a>
            <a href="tel:03182715442" className="social-link" aria-label="Phone">
              <FiPhone size={20} />
            </a>
          </motion.div>
        </div>

        <motion.div
          className="hero-right"
          initial={{ opacity: 0, scale: 0.8, rotateY: 20 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ delay: 0.4, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-image-wrap">
            <div className="img-ring img-ring-1" />
            <div className="img-ring img-ring-2" />
            <div className="img-ring img-ring-3" />
            <div className="img-glow" />
            <img src={ahmedImg} alt="Ahmed Ali" className="hero-image" />
            <div className="img-tag img-tag-1">
              <span className="tag-icon">🏆</span>
              <span>25,000+ Hackathon</span>
            </div>
            <div className="img-tag img-tag-2">
              <span className="tag-icon">🤖</span>
              <span>AI Engineer</span>
            </div>
            <div className="img-tag img-tag-3">
              <span className="tag-icon">⚡</span>
              <span>Founder</span>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="hero-scroll-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <FiArrowDown size={18} />
        <span>Scroll</span>
      </motion.a>
    </section>
  );
}
