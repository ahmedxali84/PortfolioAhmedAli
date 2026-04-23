import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import './About.css';

const stats = [
  { value: '3+', label: 'Years of Coding' },
  { value: '7+', label: 'Hackathons Competed' },
  { value: '155th', label: 'Harvard AI Hackathon' },
  { value: '3.5', label: 'CGPA / 4.0' },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="about" ref={ref}>
      <div className="section-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="section-tag">About Me</span>
          <h2 className="section-title">The Mind Behind<br />the Machine</h2>
        </motion.div>

        <div className="about-grid">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <p>
              I'm an <strong>AI Engineer & Full Stack Developer</strong> based in Karachi, currently pursuing
              my Bachelor's in Artificial Intelligence at the Usman Institute of Technology with a
              CGPA of 3.5/4.0 (2025–2028).
            </p>
            <p>
              As the <strong>Founder of TechFlix AI</strong>, I've led teams delivering
              Web Development, Mobile App, AI Solutions, and AI Agents projects. I also serve
              as a <strong>Senior AI Developer at BetaNex AI</strong>, collaborating with industry
              leaders to build cutting-edge intelligent systems.
            </p>
            <p>
              My passion lies in bridging research and real-world impact — from competing in
              international hackathons across 25,000 participants to deploying production-grade
              AI agents on AWS cloud infrastructure.
            </p>
            <div className="about-chips">
              {['Python', 'TensorFlow', 'PyTorch', 'LLMs', 'React', 'Node.js', 'AWS', 'NLP'].map(chip => (
                <span key={chip} className="chip">{chip}</span>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="about-stats"
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.35, duration: 0.8 }}
          >
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                className="stat-card"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.1 }}
                whileHover={{ scale: 1.04, y: -4 }}
              >
                <span className="stat-value">{s.value}</span>
                <span className="stat-label">{s.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
