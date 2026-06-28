import { motion } from 'framer-motion';
import './Tab.css';

function Tab({ tabs = [], activeTab, onChange }) {
  return (
    <div className="ds-tab">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          className={`ds-tab__item ${activeTab === tab.id ? 'ds-tab__item--active' : ''}`}
          onClick={() => onChange(tab.id)}
        >
          {tab.icon && <tab.icon />}
          <span>{tab.label}</span>
          {activeTab === tab.id && (
            <motion.div
              className="ds-tab__indicator"
              layoutId="tab-indicator"
              transition={{ type: 'spring', stiffness: 350, damping: 30 }}
            />
          )}
        </button>
      ))}
    </div>
  );
}

export default Tab;
