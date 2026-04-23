import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './Achievements.css';

const achievements = [
  {
    rank: '5th',
    event: 'SMIT AI & Data Science Hackathon',
    detail: 'Out of 2,500 participants',
    icon: '🥇',
    color: '#ffd166',
  },
  {
    rank: '5th',
    event: 'PEC Generative AI Hackathon',
    detail: 'Across Pakistan',
    icon: '🏆',
    color: '#ff6584',
  },
  {
    rank: '155th',
    event: 'Harvard University AI Hackathon',
    detail: 'International — 25,000+ participants',
    icon: '🌍',
    color: '#6c63ff',
  },
  {
    rank: 'Top 50',
    event: 'SMIT Web & App Development',
    detail: 'Out of 1,479 participants',
    icon: '⭐',
    color: '#43e8d8',
  },
  {
    rank: 'Finalist',
    event: 'IBA CS Society Hackathon',
    detail: 'Web and App Development — Final Stage',
    icon: '🎯',
    color: '#ff6584',
  },
  {
    rank: 'Participant',
    event: 'Google Firebase Studio Hackathon',
    detail: 'Vibe Coding Challenge',
    icon: '🔥',
    color: '#ffd166',
  },
  {
    rank: 'Participant',
    event: 'HEC Generative AI Hackathon',
    detail: 'Developed NoorAI',
    icon: '🤖',
    color: '#6c63ff',
  },
];

export default function Achievements() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="achievements" className="achievements" ref={ref}>
      <div className="section-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="section-tag">Competitions & Awards</span>
          <h2 className="section-title">Achievements &<br />Hackathons</h2>
        </motion.div>

        <div className="achievements-grid">
          {achievements.map((a, i) => (
            <motion.div
              key={i}
              className="achievement-card"
              style={{ '--ach-color': a.color }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ y: -6, scale: 1.02 }}
            >
              <div className="ach-icon">{a.icon}</div>
              <div className="ach-rank">{a.rank}</div>
              <div className="ach-event">{a.event}</div>
              <div className="ach-detail">{a.detail}</div>
              <div className="ach-glow" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
