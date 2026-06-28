import { motion } from 'framer-motion';
import './EmptyState.css';

function EmptyState({ icon: Icon, title, description, actionLabel, onAction }) {
  return (
    <motion.div
      className="ds-empty-state"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {Icon && (
        <div className="ds-empty-state__icon">
          <Icon />
        </div>
      )}
      <h3 className="ds-empty-state__title">{title}</h3>
      {description && <p className="ds-empty-state__description">{description}</p>}
      {actionLabel && onAction && (
        <button className="ds-empty-state__action" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </motion.div>
  );
}

export default EmptyState;
