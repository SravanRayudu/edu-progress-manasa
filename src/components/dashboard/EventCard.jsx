import { motion } from 'framer-motion';
import './EventCard.css';

function EventCard({ events }) {
  return (
    <div className="ds-events">
      {events.map((event, index) => (
        <motion.div
          key={event.id}
          className="ds-event"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: index * 0.05 }}
          whileHover={{ x: 3 }}
        >
          <div className={`ds-event__dot ds-event__dot--${event.color}`} />
          <div className="ds-event__body">
            <h4>{event.title}</h4>
            <p>{event.date}</p>
          </div>
          <span className={`ds-event__tag ds-event__tag--${event.color}`}>{event.type}</span>
        </motion.div>
      ))}
    </div>
  );
}

export default EventCard;
