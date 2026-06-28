import { motion } from 'framer-motion';
import Container from '../ui/Container';
import './StatsSection.css';

const stats = [
  { value: '1500+', label: 'Students' },
  { value: '100+', label: 'Institutions' },
  { value: '99%', label: 'Success Rate' },
  { value: '24/7', label: 'Support' },
];

function StatsSection() {
  return (
    <section className="stats-section" aria-label="EduTrack statistics">
      <Container>
        <div className="stats-section__grid">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="stat-item"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: index * 0.08, duration: 0.35 }}
            >
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default StatsSection;
