import { motion } from 'framer-motion';
import './Panel.css';

function Panel({ eyebrow, title, children, headerAction, className = '' }) {
  return (
    <motion.section
      className={`ds-panel ${className}`}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      {(eyebrow || title || headerAction) && (
        <div className="ds-panel__header">
          <div>
            {eyebrow && <p className="ds-panel__eyebrow">{eyebrow}</p>}
            {title && <h3>{title}</h3>}
          </div>
          {headerAction}
        </div>
      )}
      {children}
    </motion.section>
  );
}

export default Panel;
