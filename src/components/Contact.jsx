import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiGithub, FiSend } from 'react-icons/fi';
import './Contact.css';

const contactInfo = [
  {
    icon: <FiMail size={22} />,
    label: 'Email',
    value: 'codifyx100@gmail.com',
    href: 'mailto:codifyx100@gmail.com',
    color: '#6c63ff',
  },
  {
    icon: <FiPhone size={22} />,
    label: 'Phone',
    value: '0318-2715442',
    href: 'tel:03182715442',
    color: '#43e8d8',
  },
  {
    icon: <FiMapPin size={22} />,
    label: 'Location',
    value: 'Karachi, Pakistan',
    href: null,
    color: '#ff6584',
  },
  {
    icon: <FiGithub size={22} />,
    label: 'GitHub',
    value: 'github.com/ahmedxali84',
    href: 'https://github.com/ahmedxali84',
    color: '#ffd166',
  },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="contact" className="contact" ref={ref}>
      <div className="section-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="section-tag">Let's Connect</span>
          <h2 className="section-title">Get In Touch</h2>
        </motion.div>

        <div className="contact-layout">
          <motion.div
            className="contact-text"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <p className="contact-intro">
              I'm always open to discussing new opportunities, AI projects, collaborations,
              or just having a great tech conversation. Whether you're looking to build
              something innovative or need an AI Engineer on your team — let's talk!
            </p>

            <div className="contact-cards">
              {contactInfo.map((info, i) => (
                <motion.div
                  key={info.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                >
                  {info.href ? (
                    <a href={info.href} target={info.href.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer" className="contact-card" style={{ '--c-color': info.color }}>
                      <span className="contact-card-icon">{info.icon}</span>
                      <div>
                        <div className="contact-card-label">{info.label}</div>
                        <div className="contact-card-value">{info.value}</div>
                      </div>
                    </a>
                  ) : (
                    <div className="contact-card" style={{ '--c-color': info.color }}>
                      <span className="contact-card-icon">{info.icon}</span>
                      <div>
                        <div className="contact-card-label">{info.label}</div>
                        <div className="contact-card-value">{info.value}</div>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="contact-cta-box"
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <div className="cta-box-glow" />
            <div className="cta-emoji">👋</div>
            <h3 className="cta-title">Ready to Build Something Amazing?</h3>
            <p className="cta-body">
              From intelligent AI agents to full-stack applications, I bring ideas to life with
              precision and innovation. Currently open to exciting new opportunities.
            </p>
            <div className="cta-actions">
              <a href="mailto:codifyx100@gmail.com" className="btn-primary">
                <FiSend size={16} />
                Send Email
              </a>
              <a href="tel:03182715442" className="btn-secondary">
                <FiPhone size={16} />
                Call Me
              </a>
            </div>
            <div className="avail-badge">
              <span className="badge-dot" />
              Open to opportunities
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
