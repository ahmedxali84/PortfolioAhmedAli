import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './Experience.css';

const experiences = [
  {
    role: 'Backend Developer & AI Engineer',
    company: 'AI Edtech',
    type: 'Internship',
    period: 'March 2026 – Present',
    color: '#6c63ff',
    icon: '🚀',
    bullets: [
      'Developing sophisticated AI agents with advanced backend architecture using AWS cloud services',
      'Implementing scalable backend solutions for AI-powered educational technology platforms',
      'Collaborating with cross-functional teams to integrate ML models into production systems',
      'Optimizing system performance and ensuring robust deployment of AI agents in cloud',
    ],
  },
  {
    role: 'Senior AI Developer',
    company: 'BetaNex AI',
    type: 'Full-time',
    period: '2025 – Present',
    color: '#43e8d8',
    icon: '🤖',
    bullets: [
      'Working alongside the Founder of Pakistan Youth Foundation',
      'Collaborating with Instructor of Data Science at NED Academy',
      'Designing and developing advanced AI systems, intelligent agents, and ML pipelines',
      'Contributing to strategic AI initiatives and mentoring junior developers',
    ],
  },
  {
    role: 'Founder & CEO',
    company: 'TechFlix AI',
    type: 'Founder',
    period: '2023 – Present',
    color: '#ff6584',
    icon: '⚡',
    bullets: [
      'Founded and leading a full-service technology solutions company',
      'Delivering Web Development, Mobile App, AI Solutions, and AI Agent projects',
      'Managing Social Media Marketing campaigns and Graphic Design for diverse clients',
      'Successfully built and deployed multiple AI-powered apps and intelligent agent systems',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'CodeAlpha',
    type: 'Internship',
    period: 'Jan 2025 – Feb 2025',
    color: '#ffd166',
    icon: '🎨',
    bullets: [
      'Developed responsive frontend interfaces with modern web technologies',
      'Worked on UI/UX improvements and created interactive web components',
      'Collaborated with backend team to integrate APIs seamlessly',
    ],
  },
  {
    role: 'Technical Member',
    company: 'Google Developers Group',
    type: 'Community',
    period: '2025 – Present',
    color: '#43e8d8',
    icon: '🌐',
    bullets: [
      'Active member contributing to workshops, hackathons, and knowledge-sharing',
      'Participated in Firebase and Agentic AI projects with Google technologies',
      'Gained experience in full-stack development using MERN stack & Firebase',
    ],
  },
];

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="experience" className="experience" ref={ref}>
      <div className="section-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="section-tag">Career Journey</span>
          <h2 className="section-title">Work Experience</h2>
        </motion.div>

        <div className="timeline">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              className="timeline-item"
              style={{ '--exp-color': exp.color }}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="timeline-dot">
                <span>{exp.icon}</span>
              </div>
              <div className="timeline-card">
                <div className="exp-header">
                  <div>
                    <h3 className="exp-role">{exp.role}</h3>
                    <div className="exp-company">{exp.company}</div>
                  </div>
                  <div className="exp-meta">
                    <span className="exp-type">{exp.type}</span>
                    <span className="exp-period">{exp.period}</span>
                  </div>
                </div>
                <ul className="exp-bullets">
                  {exp.bullets.map((b, j) => (
                    <li key={j}>{b}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
          <div className="timeline-line" />
        </div>
      </div>
    </section>
  );
}
