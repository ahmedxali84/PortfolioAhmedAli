import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './Skills.css';

const skillCategories = [
  {
    icon: '🧠',
    title: 'AI / ML',
    color: '#6c63ff',
    skills: [
      { name: 'TensorFlow', level: 90 },
      { name: 'PyTorch', level: 88 },
      { name: 'Scikit-learn', level: 92 },
      { name: 'NLP', level: 85 },
      { name: 'Computer Vision', level: 82 },
      { name: 'AI Agents', level: 88 },
    ],
  },
  {
    icon: '💻',
    title: 'Languages',
    color: '#43e8d8',
    skills: [
      { name: 'Python', level: 95 },
      { name: 'JavaScript', level: 88 },
      { name: 'C++', level: 75 },
      { name: 'Java', level: 72 },
      { name: 'Rust', level: 60 },
      { name: 'Kotlin', level: 65 },
    ],
  },
  {
    icon: '🌐',
    title: 'Full Stack',
    color: '#ff6584',
    skills: [
      { name: 'React.js', level: 90 },
      { name: 'Node.js', level: 85 },
      { name: 'Express.js', level: 83 },
      { name: 'React Native', level: 78 },
      { name: 'MongoDB', level: 80 },
      { name: 'PostgreSQL', level: 76 },
    ],
  },
  {
    icon: '☁️',
    title: 'Cloud & Tools',
    color: '#ffd166',
    skills: [
      { name: 'AWS', level: 78 },
      { name: 'Firebase', level: 85 },
      { name: 'Docker', level: 70 },
      { name: 'Git / GitHub', level: 92 },
      { name: 'Redis', level: 72 },
      { name: 'Supabase', level: 75 },
    ],
  },
];

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="skills" className="skills" ref={ref}>
      <div className="section-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="section-tag">Technical Arsenal</span>
          <h2 className="section-title">Skills & Expertise</h2>
        </motion.div>

        <div className="skills-grid">
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              className="skill-card"
              style={{ '--cat-color': cat.color }}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: ci * 0.12, duration: 0.7 }}
              whileHover={{ y: -6 }}
            >
              <div className="skill-card-header">
                <span className="skill-icon">{cat.icon}</span>
                <h3 className="skill-cat-title">{cat.title}</h3>
              </div>
              <div className="skill-bars">
                {cat.skills.map((skill, si) => (
                  <div key={skill.name} className="skill-bar-row">
                    <div className="skill-bar-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-pct">{skill.level}%</span>
                    </div>
                    <div className="skill-bar-track">
                      <motion.div
                        className="skill-bar-fill"
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : {}}
                        transition={{ delay: ci * 0.12 + si * 0.06 + 0.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
