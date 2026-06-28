import { motion } from 'framer-motion';
import './AnnouncementCard.css';

function AnnouncementCard({ announcements }) {
  return (
    <div className="ds-announcements">
      {announcements.map((item, index) => (
        <motion.div
          key={item.id}
          className="ds-announcement"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.05 }}
          whileHover={{ y: -2 }}
        >
          <div className={`ds-announcement__priority ds-announcement__priority--${item.priority}`} />
          <div className="ds-announcement__body">
            <h4>{item.title}</h4>
            <p>{item.description}</p>
            <span className="ds-announcement__date">{item.date}</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default AnnouncementCard;
