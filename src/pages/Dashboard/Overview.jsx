import { motion } from 'framer-motion';
import {
  Activity,
  BarChart3,
  Calendar,
  CheckCircle,
  ChevronRight,
  FileText,
  Layers,
  Plus,
  Settings,
  Shield,
  TrendingUp,
  Users,
  BookOpen,
  UserPlus,
  Award,
  Clock,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import './Overview.css';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.07, delayChildren: 0.1 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
};

const stats = [
  {
    label: 'Total Students',
    value: '1,248',
    change: '+12.4%',
    trend: 'up',
    accent: 'violet',
    icon: Users,
  },
  {
    label: 'Attendance',
    value: '96%',
    change: '+3.1%',
    trend: 'up',
    accent: 'blue',
    icon: Shield,
  },
  {
    label: 'Average Marks',
    value: '82%',
    change: '+4.2%',
    trend: 'up',
    accent: 'orange',
    icon: TrendingUp,
  },
  {
    label: 'Departments',
    value: '12',
    change: '+2 new',
    trend: 'up',
    accent: 'emerald',
    icon: Layers,
  },
];

const quickActions = [
  {
    title: 'Add Student',
    subtitle: 'Create a new student profile',
    icon: Plus,
    accent: 'violet',
  },
  {
    title: 'Attendance',
    subtitle: 'Track daily attendance',
    icon: CheckCircle,
    accent: 'blue',
  },
  {
    title: 'Reports',
    subtitle: 'Generate & export reports',
    icon: FileText,
    accent: 'orange',
  },
  {
    title: 'Settings',
    subtitle: 'Manage your preferences',
    icon: Settings,
    accent: 'emerald',
  },
];

const recentActivities = [
  {
    title: 'Student Added',
    detail: 'Aisha Khan enrolled in Computer Science',
    time: '10 min ago',
    icon: UserPlus,
    color: '#F59E0B',
  },
  {
    title: 'Attendance Updated',
    detail: 'Morning attendance synced for 24 classes',
    time: '45 min ago',
    icon: CheckCircle,
    color: '#3B82F6',
  },
  {
    title: 'Report Generated',
    detail: 'Weekly performance report is ready',
    time: '1 hr ago',
    icon: FileText,
    color: '#F97316',
  },
  {
    title: 'New Teacher Joined',
    detail: 'Dr. Sarah Williams joined the faculty',
    time: '3 hrs ago',
    icon: Award,
    color: '#10B981',
  },
];

const upcomingEvents = [
  {
    title: 'Mid Semester Exam',
    date: 'Jul 15, 2026',
    tag: 'Exam',
    tagColor: 'violet',
  },
  {
    title: 'Science Exhibition',
    date: 'Jul 22, 2026',
    tag: 'Event',
    tagColor: 'blue',
  },
  {
    title: 'Parent Meeting',
    date: 'Jul 28, 2026',
    tag: 'Meeting',
    tagColor: 'orange',
  },
  {
    title: 'Sports Day',
    date: 'Aug 05, 2026',
    tag: 'Sports',
    tagColor: 'emerald',
  },
];

const announcements = [
  {
    title: 'System Maintenance',
    detail: 'Scheduled server maintenance tonight at 10 PM IST.',
    icon: Settings,
  },
  {
    title: 'New Semester Registration',
    detail: 'Registration for Fall 2026 opens next week.',
    icon: BookOpen,
  },
  {
    title: 'Faculty Workshop',
    detail: 'AI in Education workshop on August 10th.',
    icon: Award,
  },
];

function StatCard({ icon: Icon, label, value, change, accent }) {
  return (
    <motion.article
      className={`ov-stat ov-stat--${accent}`}
      variants={fadeUp}
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ duration: 0.2 }}
    >
      <div className={`ov-stat__icon ov-stat__icon--${accent}`}>
        <Icon size={22} />
      </div>
      <div className="ov-stat__body">
        <p className="ov-stat__label">{label}</p>
        <h3 className="ov-stat__value">{value}</h3>
        <span className="ov-stat__change">
          <TrendingUp size={12} /> {change}
        </span>
      </div>
      <div className={`ov-stat__glow ov-stat__glow--${accent}`} />
    </motion.article>
  );
}

function QuickActionCard({ icon: Icon, title, subtitle, accent }) {
  return (
    <motion.button
      type="button"
      className={`ov-quick ov-quick--${accent}`}
      whileHover={{ y: -3, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2 }}
    >
      <div className={`ov-quick__icon ov-quick__icon--${accent}`}>
        <Icon size={18} />
      </div>
      <div className="ov-quick__text">
        <h4>{title}</h4>
        <p>{subtitle}</p>
      </div>
      <ChevronRight size={16} className="ov-quick__arrow" />
    </motion.button>
  );
}

function Overview() {
  const { user } = useAuth();
  const displayName = user?.name?.split(' ')[0] || 'Admin';

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <motion.div
      className="ov-page"
      variants={container}
      initial="hidden"
      animate="show"
    >
      <motion.section className="ov-banner" variants={fadeUp}>
        <div className="ov-banner__content">
          <p className="ov-banner__date">{today}</p>
          <h1 className="ov-banner__title">
            {greeting}, {displayName} 👋
          </h1>
          <p className="ov-banner__subtitle">
            Manage your institution efficiently from one place.
          </p>
          <div className="ov-banner__chips">
            <span>
              <Shield size={14} /> Secure Access
            </span>
            <span>
              <Activity size={14} /> Live Overview
            </span>
          </div>
        </div>
        <div className="ov-banner__card">
          <p className="ov-banner__card-label">Today's Summary</p>
          <div className="ov-banner__card-row">
            <strong>24</strong>
            <span>Classes Scheduled</span>
          </div>
          <div className="ov-banner__card-row">
            <strong>9</strong>
            <span>Pending Tasks</span>
          </div>
          <div className="ov-banner__card-row">
            <strong>98%</strong>
            <span>Today's Attendance</span>
          </div>
        </div>
      </motion.section>

      <motion.section
        className="ov-stats"
        variants={container}
        aria-label="Key statistics"
      >
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </motion.section>

      <div className="ov-grid ov-grid--two">
        <motion.section className="ov-panel" variants={fadeUp}>
          <div className="ov-panel__header">
            <div>
              <p className="ov-panel__eyebrow">Quick Access</p>
              <h3>Quick Actions</h3>
            </div>
          </div>
          <div className="ov-quick-grid">
            {quickActions.map((action) => (
              <QuickActionCard key={action.title} {...action} />
            ))}
          </div>
        </motion.section>

        <motion.section className="ov-panel" variants={fadeUp}>
          <div className="ov-panel__header">
            <div>
              <p className="ov-panel__eyebrow">Activity Stream</p>
              <h3>Recent Activity</h3>
            </div>
          </div>
          <div className="ov-timeline">
            {recentActivities.map((item) => (
              <div key={item.title} className="ov-timeline__item">
                <div
                  className="ov-timeline__icon"
                  style={{ background: `${item.color}18`, color: item.color }}
                >
                  <item.icon size={16} />
                </div>
                <div className="ov-timeline__body">
                  <h4>{item.title}</h4>
                  <p>{item.detail}</p>
                  <span className="ov-timeline__time">
                    <Clock size={12} /> {item.time}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.section>
      </div>

      <div className="ov-grid ov-grid--three">
        <motion.section className="ov-panel" variants={fadeUp}>
          <div className="ov-panel__header">
            <div>
              <p className="ov-panel__eyebrow">Calendar</p>
              <h3>Upcoming Events</h3>
            </div>
          </div>
          <div className="ov-events">
            {upcomingEvents.map((event) => (
              <div key={event.title} className="ov-event">
                <div className={`ov-event__dot ov-event__dot--${event.tagColor}`} />
                <div className="ov-event__body">
                  <h4>{event.title}</h4>
                  <p>{event.date}</p>
                </div>
                <span className={`ov-event__tag ov-event__tag--${event.tagColor}`}>
                  {event.tag}
                </span>
              </div>
            ))}
          </div>
        </motion.section>

        <motion.section className="ov-panel" variants={fadeUp}>
          <div className="ov-panel__header">
            <div>
              <p className="ov-panel__eyebrow">Notices</p>
              <h3>Announcements</h3>
            </div>
          </div>
          <div className="ov-announcements">
            {announcements.map((item) => (
              <div key={item.title} className="ov-announcement">
                <div className="ov-announcement__icon">
                  <item.icon size={16} />
                </div>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        <motion.section className="ov-panel ov-panel--chart" variants={fadeUp}>
          <div className="ov-panel__header">
            <div>
              <p className="ov-panel__eyebrow">Performance</p>
              <h3>Attendance Trend</h3>
            </div>
          </div>
          <svg
            className="ov-chart"
            viewBox="0 0 320 140"
            role="img"
            aria-label="Attendance trend chart"
          >
            <defs>
              <linearGradient id="ov-stroke" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0F172A" />
                <stop offset="100%" stopColor="#1E293B" />
              </linearGradient>
              <linearGradient id="ov-fill" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="rgba(15,23,42,0.12)" />
                <stop offset="100%" stopColor="rgba(15,23,42,0.02)" />
              </linearGradient>
            </defs>
            <path
              d="M10 108 C50 100, 80 76, 120 82 S190 92, 220 62 S280 24, 310 22"
              stroke="url(#ov-stroke)"
              strokeWidth="4"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M10 108 C50 100, 80 76, 120 82 S190 92, 220 62 S280 24, 310 22 L310 140 L10 140 Z"
              fill="url(#ov-fill)"
            />
            <circle cx="10" cy="108" r="4" fill="#0F172A" />
            <circle cx="120" cy="82" r="4" fill="#0F172A" />
            <circle cx="220" cy="62" r="4" fill="#1E293B" />
            <circle cx="310" cy="22" r="4" fill="#1E293B" />
          </svg>
          <div className="ov-chart__legend">
            <span>
              <BarChart3 size={14} /> Weekly Avg: <strong>94.2%</strong>
            </span>
          </div>
        </motion.section>
      </div>
    </motion.div>
  );
}

export default Overview;
