import { motion } from 'framer-motion';
import './StatsCard.css';

function StatsCard({ icon: Icon, label, value, change, accent = 'violet', delay = 0 }) {
  return (
    <motion.article
      className={`ds-stats-card ds-stats-card--${accent}`}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut', delay }}
      whileHover={{ y: -4, scale: 1.01 }}
    >
      <div className={`ds-stats-card__icon ds-stats-card__icon--${accent}`}>
        <Icon />
      </div>
      <div className="ds-stats-card__body">
        <p className="ds-stats-card__label">{label}</p>
        <h3 className="ds-stats-card__value">{value}</h3>
        <span className="ds-stats-card__change">{change}</span>
      </div>
      <div className={`ds-stats-card__glow ds-stats-card__glow--${accent}`} />
    </motion.article>
  );
}

export default StatsCard;
