import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Clock,
  Calendar,
  X,
} from 'lucide-react';
import PageHeader from '../../../components/dashboard/PageHeader';
import Badge from '../../../components/ui/enterprise/Badge';
import Modal from '../../../components/ui/enterprise/Modal';
import { calendarEvents } from '../../../data/enterpriseData';
import './CalendarPage.css';

const eventColors = {
  exam: { bg: 'rgba(245, 158, 11, 0.1)', color: '#F59E0B', dot: '#F59E0B' },
  assignment: { bg: 'rgba(249, 115, 22, 0.1)', color: '#f97316', dot: '#f97316' },
  holiday: { bg: 'rgba(16, 185, 129, 0.1)', color: '#10b981', dot: '#10b981' },
  meeting: { bg: 'rgba(6, 182, 212, 0.1)', color: '#06b6d4', dot: '#06b6d4' },
  birthday: { bg: 'rgba(244, 63, 94, 0.1)', color: '#f43f5e', dot: '#f43f5e' },
  system: { bg: 'rgba(37, 99, 235, 0.1)', color: '#2563eb', dot: '#2563eb' },
  academic: { bg: 'rgba(37, 99, 235, 0.1)', color: '#2563eb', dot: '#2563eb' },
};

const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 5, 1));
  const [selectedDate, setSelectedDate] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [events, setEvents] = useState(calendarEvents);
  const [newEvent, setNewEvent] = useState({
    title: '',
    date: '',
    time: '09:00',
    type: 'exam',
  });

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const calendarDays = useMemo(() => {
    const days = [];
    for (let i = firstDay - 1; i >= 0; i--) {
      days.push({ day: daysInPrevMonth - i, currentMonth: false, date: new Date(year, month - 1, daysInPrevMonth - i) });
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push({ day: i, currentMonth: true, date: new Date(year, month, i) });
    }
    const remaining = 42 - days.length;
    for (let i = 1; i <= remaining; i++) {
      days.push({ day: i, currentMonth: false, date: new Date(year, month + 1, i) });
    }
    return days;
  }, [year, month, firstDay, daysInMonth, daysInPrevMonth]);

  const getEventsForDate = (date) => {
    const dateStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    return events.filter((e) => e.date === dateStr);
  };

  const today = new Date();
  const isToday = (date) =>
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear();

  const isSelected = (date) =>
    selectedDate &&
    date.getDate() === selectedDate.getDate() &&
    date.getMonth() === selectedDate.getMonth() &&
    date.getFullYear() === selectedDate.getFullYear();

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const selectedDayEvents = selectedDate ? getEventsForDate(selectedDate) : [];

  const upcomingEvents = useMemo(() => {
    const now = new Date();
    return events
      .filter((e) => new Date(e.date) >= now)
      .sort((a, b) => new Date(a.date) - new Date(b.date))
      .slice(0, 6);
  }, [events]);

  const handleAddEvent = () => {
    if (!newEvent.title.trim() || !newEvent.date.trim()) return;
    const ev = {
      id: `cal-${Date.now()}`,
      ...newEvent,
      time: newEvent.time || 'All Day',
      color: newEvent.type,
    };
    setEvents((prev) => [...prev, ev]);
    setNewEvent({ title: '', date: '', time: '09:00', type: 'exam' });
    setShowModal(false);
  };

  return (
    <motion.div
      className="cal-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <PageHeader
        title="Academic Calendar"
        subtitle="View and manage academic events, exams, and important dates."
        action={
          <button className="cal-add-btn" onClick={() => setShowModal(true)}>
            <Plus size={16} /> Add Event
          </button>
        }
      />

      <div className="cal-layout">
        <div className="cal-main">
          <div className="cal-nav">
            <button className="cal-nav__btn" onClick={prevMonth}>
              <ChevronLeft size={18} />
            </button>
            <h2 className="cal-nav__title">{monthNames[month]} {year}</h2>
            <button className="cal-nav__btn" onClick={nextMonth}>
              <ChevronRight size={18} />
            </button>
          </div>

          <div className="cal-weekdays">
            {daysOfWeek.map((d) => (
              <div key={d} className="cal-weekday">{d}</div>
            ))}
          </div>

          <div className="cal-grid">
            {calendarDays.map((dayInfo, i) => {
              const dayEvents = getEventsForDate(dayInfo.date);
              return (
                <motion.button
                  key={i}
                  className={`cal-day ${!dayInfo.currentMonth ? 'cal-day--other' : ''} ${isToday(dayInfo.date) ? 'cal-day--today' : ''} ${isSelected(dayInfo.date) ? 'cal-day--selected' : ''}`}
                  onClick={() => setSelectedDate(dayInfo.date)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <span className="cal-day__number">{dayInfo.day}</span>
                  <div className="cal-day__dots">
                    {dayEvents.slice(0, 3).map((ev, j) => (
                      <span
                        key={j}
                        className="cal-day__dot"
                        style={{ background: eventColors[ev.type]?.dot || '#6366f1' }}
                      />
                    ))}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        <div className="cal-sidebar">
          <div className="cal-sidebar__section">
            <h3 className="cal-sidebar__title">
              <Calendar size={16} /> {selectedDate ? `Events on ${selectedDate.getDate()} ${monthNames[selectedDate.getMonth()]}` : 'Upcoming Events'}
            </h3>
            <div className="cal-events-list">
              {(selectedDate ? selectedDayEvents : upcomingEvents).length === 0 ? (
                <p className="cal-no-events">No events scheduled</p>
              ) : (
                (selectedDate ? selectedDayEvents : upcomingEvents).map((ev, i) => {
                  const config = eventColors[ev.type] || eventColors.exam;
                  return (
                    <motion.div
                      key={ev.id}
                      className="cal-event-item"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <div className="cal-event-item__dot" style={{ background: config.dot }} />
                      <div className="cal-event-item__content">
                        <h4>{ev.title}</h4>
                        <div className="cal-event-item__meta">
                          <span><Clock size={10} /> {ev.time}</span>
                          <span>{ev.date}</span>
                        </div>
                      </div>
                      <Badge
                        variant={ev.type === 'exam' ? 'violet' : ev.type === 'holiday' ? 'emerald' : ev.type === 'assignment' ? 'orange' : 'blue'}
                        size="sm"
                      >
                        {ev.type}
                      </Badge>
                    </motion.div>
                  );
                })
              )}
            </div>
          </div>

          <div className="cal-sidebar__section">
            <h3 className="cal-sidebar__title">Event Types</h3>
            <div className="cal-legend">
              {Object.entries(eventColors).slice(0, 6).map(([type, config]) => (
                <div key={type} className="cal-legend__item">
                  <span className="cal-legend__dot" style={{ background: config.dot }} />
                  <span className="cal-legend__label">{type.charAt(0).toUpperCase() + type.slice(1)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Add Event"
        size="sm"
        footer={
          <div className="cal-modal-footer">
            <button className="cal-modal-cancel" onClick={() => setShowModal(false)}>Cancel</button>
            <button
              className="cal-modal-submit"
              onClick={handleAddEvent}
              disabled={!newEvent.title.trim() || !newEvent.date.trim()}
            >
              Add Event
            </button>
          </div>
        }
      >
        <div className="cal-form">
          <div className="cal-form__field">
            <label>Event Title</label>
            <input
              type="text"
              value={newEvent.title}
              onChange={(e) => setNewEvent((p) => ({ ...p, title: e.target.value }))}
              placeholder="e.g., Midterm Exam"
            />
          </div>
          <div className="cal-form__row">
            <div className="cal-form__field">
              <label>Date</label>
              <input
                type="date"
                value={newEvent.date}
                onChange={(e) => setNewEvent((p) => ({ ...p, date: e.target.value }))}
              />
            </div>
            <div className="cal-form__field">
              <label>Time</label>
              <input
                type="time"
                value={newEvent.time}
                onChange={(e) => setNewEvent((p) => ({ ...p, time: e.target.value }))}
              />
            </div>
          </div>
          <div className="cal-form__field">
            <label>Event Type</label>
            <select
              value={newEvent.type}
              onChange={(e) => setNewEvent((p) => ({ ...p, type: e.target.value }))}
            >
              {Object.keys(eventColors).map((t) => (
                <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>
              ))}
            </select>
          </div>
        </div>
      </Modal>
    </motion.div>
  );
}

export default CalendarPage;
