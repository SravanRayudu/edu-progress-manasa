import { motion } from 'framer-motion';
import { ArrowRight, Clock } from 'lucide-react';
import './ComingSoon.css';

/**
 * Reusable "Coming Soon" placeholder page.
 * Used by Attendance, Reports, Analytics, and Settings pages.
 */
function ComingSoon({ icon: Icon, title, subtitle, desc, features = [], accentColor, accent }) {
  const resolvedAccent = accentColor || accent || 'violet';
  const resolvedSubtitle = subtitle || desc || '';
  return (
    <motion.div
      className="cs-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      <div className={`cs-card cs-card--${resolvedAccent}`}>
        {/* Decorative background elements */}
        <div className="cs-card__decor">
          <div className="cs-card__ring cs-card__ring--1" />
          <div className="cs-card__ring cs-card__ring--2" />
          <div className="cs-card__ring cs-card__ring--3" />
        </div>

        {/* Icon */}
        <motion.div
          className={`cs-card__icon cs-card__icon--${resolvedAccent}`}
          animate={{ scale: [1, 1.06, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Icon />
        </motion.div>

        {/* Content */}
        <div className="cs-card__badge">
          <Clock /> Coming Soon
        </div>
        <h1 className="cs-card__title">{title}</h1>
        <p className="cs-card__subtitle">{resolvedSubtitle}</p>

        {/* Feature chips */}
        {features.length > 0 && (
          <div className="cs-card__features">
            {features.map((feature) => (
              <span key={feature.label} className="cs-feature">
                <feature.icon />
                {feature.label}
              </span>
            ))}
          </div>
        )}

        {/* CTA */}
        <div className="cs-card__cta">
          <button type="button" className="cs-btn" disabled>
            Under Development <ArrowRight />
          </button>
        </div>

        {/* Progress indicator */}
        <div className="cs-card__progress">
          <div className="cs-card__progress-bar">
            <motion.div
              className={`cs-card__progress-fill cs-card__progress-fill--${resolvedAccent}`}
              initial={{ width: 0 }}
              animate={{ width: '35%' }}
              transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
            />
          </div>
          <span>35% Complete</span>
        </div>
      </div>
    </motion.div>
  );
}

export default ComingSoon;
