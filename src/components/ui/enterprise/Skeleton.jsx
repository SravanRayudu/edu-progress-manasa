import { motion } from 'framer-motion';
import './Skeleton.css';

const shimmer = {
  initial: { backgroundPosition: '-200% 0' },
  animate: { backgroundPosition: '200% 0' },
  transition: { duration: 1.5, repeat: Infinity, ease: 'linear' },
};

function Skeleton({ variant = 'text', width, height, count = 1 }) {
  const style = {};
  if (width) style.width = width;
  if (height) style.height = height;

  const items = Array.from({ length: count }, (_, i) => i);

  if (variant === 'card') {
    return (
      <div className="ds-skeleton ds-skeleton--card" style={style}>
        <motion.div className="ds-skeleton__img" {...shimmer} />
        <div className="ds-skeleton__card-body">
          <motion.div className="ds-skeleton__line ds-skeleton__line--lg" {...shimmer} />
          <motion.div className="ds-skeleton__line ds-skeleton__line--md" {...shimmer} />
          <motion.div className="ds-skeleton__line ds-skeleton__line--sm" {...shimmer} />
        </div>
      </div>
    );
  }

  return (
    <div className="ds-skeleton-group">
      {items.map((i) => (
        <motion.div
          key={i}
          className={`ds-skeleton ds-skeleton--${variant}`}
          style={variant === 'text' ? style : { ...style }}
          {...shimmer}
        />
      ))}
    </div>
  );
}

export default Skeleton;
