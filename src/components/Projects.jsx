import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import './Projects.css';

const projects = [
  {
    title: 'NoorAI',
    desc: 'AI-powered application developed for the HEC Generative AI Hackathon. Leverages advanced LLMs to provide intelligent assistance for Pakistani students and educators.',
    tags: ['Python', 'LLM', 'Generative AI', 'React'],
    github: 'https://github.com/ahmedxali84/HEC-Hackathon-NoorAI',
    color: '#6c63ff',
    icon: '🌙',
    featured: true,
  },
  {
    title: 'RealTime Crypto Analysis',
    desc: 'Real-time cryptocurrency analysis tool built for the SMIT AI & Data Science Hackathon. Provides live market insights, trend analysis, and predictive modeling.',
    tags: ['Python', 'Data Science', 'ML', 'WebSocket'],
    github: 'https://github.com/ahmedxali84/SaylaniAI-DataScience-Hackathon',
    color: '#43e8d8',
    icon: '📈',
    featured: true,
  },
  {
    title: 'Neighbourly',
    desc: 'Community-focused web/app solution developed for the IBA CS Society Hackathon (Final Stage). Connects neighbors for resource sharing and community building.',
    tags: ['React Native', 'Node.js', 'MongoDB', 'Firebase'],
    github: 'https://github.com/ahmedxali84/IBA-Hackathon-FinalStage-',
    color: '#ff6584',
    icon: '🏘️',
    featured: true,
  },
  {
    title: 'Portfolio Website',
    desc: 'Personal portfolio website showcasing projects, skills, and professional experience. Built with React.js and modern animation libraries.',
    tags: ['React', 'Framer Motion', 'CSS', 'Vite'],
    github: 'https://github.com/ahmedxali84/PortfolioAhmedAli',
    color: '#ffd166',
    icon: '🎨',
    featured: false,
  },
];

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="projects" className="projects" ref={ref}>
      <div className="section-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="section-tag">Built with Passion</span>
          <h2 className="section-title">Featured Projects</h2>
        </motion.div>

        <div className="projects-grid">
          {projects.map((proj, i) => (
            <motion.div
              key={proj.title}
              className={`project-card ${proj.featured ? 'featured' : ''}`}
              style={{ '--proj-color': proj.color }}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.7 }}
              whileHover={{ y: -8 }}
            >
              <div className="project-top">
                <span className="project-icon">{proj.icon}</span>
                <div className="project-links">
                  <a href={proj.github} target="_blank" rel="noreferrer" className="icon-link" aria-label="GitHub">
                    <FiGithub size={18} />
                  </a>
                  <a href={proj.github} target="_blank" rel="noreferrer" className="icon-link" aria-label="Live">
                    <FiExternalLink size={18} />
                  </a>
                </div>
              </div>

              <h3 className="project-title">{proj.title}</h3>
              <p className="project-desc">{proj.desc}</p>

              <div className="project-tags">
                {proj.tags.map(tag => (
                  <span key={tag} className="project-tag">{tag}</span>
                ))}
              </div>

              <div className="project-glow" />
            </motion.div>
          ))}
        </div>

        <motion.div
          className="projects-cta"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
        >
          <a href="https://github.com/ahmedxali84" target="_blank" rel="noreferrer" className="btn-primary">
            <FiGithub size={18} />
            View All on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
