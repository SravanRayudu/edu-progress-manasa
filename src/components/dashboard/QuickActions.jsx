import { motion } from 'framer-motion';
import './QuickActions.css';

function QuickActions({ actions }) {
  return (
    <div className="ds-quick-grid">
      {actions.map((action, i) => (
        <motion.button
          key={i}
          type="button"
          className={`ds-quick ds-quick--${action.accent}`}
          whileHover={{ y: -3, scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={action.onClick}
          transition={{ duration: 0.2 }}
        >
          <div className={`ds-quick__icon ds-quick__icon--${action.accent}`}>
            <action.icon />
          </div>
          <div className="ds-quick__text">
            <h4>{action.title}</h4>
            <p>{action.subtitle}</p>
          </div>
        </motion.button>
      ))}
    </div>
  );
}

export default QuickActions;
