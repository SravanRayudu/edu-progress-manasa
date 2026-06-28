import { motion } from 'framer-motion';
import { Check, X, Pencil, Bell, Shield, BookOpen, UserPlus } from 'lucide-react';
import './ActivityTimeline.css';

const iconMap = {
  check: { icon: Check, bg: 'rgba(16, 185, 129, 0.12)', color: '#10B981' },
  x: { icon: X, bg: 'rgba(220, 38, 38, 0.12)', color: '#DC2626' },
  edit: { icon: Pencil, bg: 'rgba(15, 23, 42, 0.08)', color: '#334155' },
  bell: { icon: Bell, bg: 'rgba(245, 158, 11, 0.12)', color: '#D97706' },
  shield: { icon: Shield, bg: 'rgba(245, 158, 11, 0.12)', color: '#D97706' },
  book: { icon: BookOpen, bg: 'rgba(15, 23, 42, 0.08)', color: '#334155' },
  userplus: { icon: UserPlus, bg: 'rgba(16, 185, 129, 0.12)', color: '#10B981' },
};

function ActivityTimeline({ activities }) {
  return (
    <div className="ds-timeline">
      {activities.map((item, index) => {
        const iconConfig = iconMap[item.icon] || iconMap.check;
        const IconComponent = iconConfig.icon;
        return (
          <motion.div
            key={item.id}
            className="ds-timeline__item"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <div
              className="ds-timeline__icon"
              style={{ background: iconConfig.bg, color: iconConfig.color }}
            >
              <IconComponent />
            </div>
            <div className="ds-timeline__body">
              <p>{item.message}</p>
              <span className="ds-timeline__time">{item.time}</span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

export default ActivityTimeline;
