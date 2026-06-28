import { motion } from 'framer-motion';
import {
  Users,
  BookOpen,
  CheckCircle,
  FileText,
  Settings,
  Award,
  TrendingUp,
  Layers,
  Plus,
  Clock,
  Calendar,
  Activity,
} from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import '../Overview.css';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.1 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
};

function AdminOverview() {
  const { user, assignments, users } = useAuth();
  const navigate = useNavigate();
  const displayName = user?.name?.split(' ')[0] || 'Admin';

  const totalStudents = users.filter(u => u.role === 'student').length;
  const pendingApprovals = assignments.filter(a => a.status === 'Pending').length;

  const stats = [
    {
      label: 'Total Students',
      value: totalStudents,
      change: '+4.2%',
      trend: 'up',
      accent: 'violet',
      icon: Users,
    },
    {
      label: 'Active Assignments',
      value: assignments.filter(a => a.status === 'Approved').length,
      change: 'Live tracking',
      trend: 'up',
      accent: 'blue',
      icon: CheckCircle,
    },
    {
      label: 'Pending Approvals',
      value: pendingApprovals,
      change: pendingApprovals > 0 ? `${pendingApprovals} action needed` : 'All caught up',
      trend: pendingApprovals > 0 ? 'down' : 'up',
      accent: pendingApprovals > 0 ? 'orange' : 'emerald',
      icon: Clock,
    },
    {
      label: 'Institutions Registered',
      value: Array.from(new Set(assignments.map(a => a.institution))).length,
      change: 'Direct console',
      trend: 'up',
      accent: 'emerald',
      icon: Layers,
    },
  ];

  const quickActions = [
    {
      title: 'Manage Students',
      subtitle: 'Assign & approve records',
      icon: Users,
      accent: 'violet',
      path: '/dashboard/admin/students',
    },
    {
      title: 'Teachers Console',
      subtitle: 'Manage faculty details',
      icon: Award,
      accent: 'blue',
      path: '/dashboard/admin/teachers',
    },
    {
      title: 'Institution setup',
      subtitle: 'Configure departments & classes',
      icon: Layers,
      accent: 'orange',
      path: '/dashboard/admin/institutions',
    },
    {
      title: 'System Settings',
      subtitle: 'Global configurations',
      icon: Settings,
      accent: 'emerald',
      path: '/dashboard/admin/settings',
    },
  ];

  const recentRegistrations = assignments.slice(-4).reverse();

  return (
    <motion.div
      className="ov-page"
      variants={container}
      initial="hidden"
      animate="show"
    >
      {/* Welcome Banner */}
      <motion.section className="ov-banner" variants={fadeUp}>
        <div className="ov-banner__content">
          <p className="ov-banner__date">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</p>
          <h1 className="ov-banner__title">Console Overview, {displayName}</h1>
        </div>
      </motion.section>

      {/* Stats Cards */}
      <motion.section className="ov-stats ov-stats--strip" variants={container} aria-label="Key statistics">
        {stats.map((stat, i) => (
          <motion.article
            key={i}
            className={`ov-stat ov-stat--${stat.accent}`}
            variants={fadeUp}
            whileHover={{ y: -4, scale: 1.01 }}
            transition={{ duration: 0.2 }}
          >
            <div className={`ov-stat__icon ov-stat__icon--${stat.accent}`}>
              <stat.icon size={22} strokeWidth={2} />
            </div>
            <div className="ov-stat__body">
              <p className="ov-stat__label">{stat.label}</p>
              <h3 className="ov-stat__value">{stat.value}</h3>
              <span className="ov-stat__change">
                {stat.change}
              </span>
            </div>
            <div className={`ov-stat__glow ov-stat__glow--${stat.accent}`} />
          </motion.article>
        ))}
      </motion.section>

      {/* Main Content */}
      <div className="ov-main">

      {/* Grid: Quick Actions + Timeline */}
      <div className="ov-grid ov-grid--two">
        <motion.section className="ov-panel" variants={fadeUp}>
          <div className="ov-panel__header">
            <div>
              <p className="ov-panel__eyebrow">Quick Access</p>
              <h3>Quick Actions</h3>
            </div>
          </div>
          <div className="ov-quick-grid">
            {quickActions.map((action, i) => (
              <motion.button
                key={i}
                type="button"
                className={`ov-quick ov-quick--${action.accent}`}
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate(action.path)}
                transition={{ duration: 0.2 }}
              >
                <div className={`ov-quick__icon ov-quick__icon--${action.accent}`}>
                  <action.icon size={20} strokeWidth={2} />
                </div>
                <div className="ov-quick__text">
                  <h4>{action.title}</h4>
                  <p>{action.subtitle}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.section>

        <motion.section className="ov-panel" variants={fadeUp}>
          <div className="ov-panel__header">
            <div>
              <p className="ov-panel__eyebrow">Recent Requests</p>
              <h3>Student Registrations</h3>
            </div>
          </div>
          <div className="ov-timeline">
            {recentRegistrations.length === 0 ? (
              <p className="ov-empty-msg">No student registrations recorded.</p>
            ) : (
              recentRegistrations.map((item, index) => (
                <div key={index} className="ov-timeline__item">
                  <div
                    className="ov-timeline__icon"
                    style={{
                      background: item.status === 'Approved' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(249, 115, 22, 0.15)',
                      color: item.status === 'Approved' ? '#10b981' : '#f97316',
                    }}
                  >
                    <Users size={16} strokeWidth={2} />
                  </div>
                  <div className="ov-timeline__body">
                    <h4>{item.email}</h4>
                    <p>
                      Assigned to <strong>{item.institution}</strong> ({item.department})
                    </p>
                    <span
                      style={{
                        padding: '0.15rem 0.5rem',
                        borderRadius: '12px',
                        fontSize: '0.7rem',
                        fontWeight: '700',
                        color: 'white',
                        background: item.status === 'Approved' ? '#10b981' : item.status === 'Pending' ? '#f97316' : '#64748b',
                        display: 'inline-block',
                        marginTop: '0.3rem',
                      }}
                    >
                      {item.status}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </motion.section>
      </div>

      {/* Events, Notices, and Performance Chart */}
      <div className="ov-grid ov-grid--three-custom">
        <motion.section className="ov-panel" variants={fadeUp}>
          <div className="ov-panel__header">
            <div>
              <p className="ov-panel__eyebrow">Events Calendar</p>
              <h3>Upcoming Events</h3>
            </div>
          </div>
          <div className="ov-events">
            <div className="ov-event">
              <div className="ov-event__dot ov-event__dot--violet" />
              <div className="ov-event__body">
                <h4>System Sync</h4>
                <p>Jul 10, 2026</p>
              </div>
              <span className="ov-event__tag ov-event__tag--violet">System</span>
            </div>
            <div className="ov-event">
              <div className="ov-event__dot ov-event__dot--blue" />
              <div className="ov-event__body">
                <h4>University Audit</h4>
                <p>Jul 20, 2026</p>
              </div>
              <span className="ov-event__tag ov-event__tag--blue">Compliance</span>
            </div>
            <div className="ov-event">
              <div className="ov-event__dot ov-event__dot--orange" />
              <div className="ov-event__body">
                <h4>Admin Briefing</h4>
                <p>Aug 02, 2026</p>
              </div>
              <span className="ov-event__tag ov-event__tag--orange">Meeting</span>
            </div>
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
            <div className="ov-announcement">
              <div className="ov-announcement__icon">
                <Settings size={16} strokeWidth={2} />
              </div>
              <div>
                <h4>Term Onboarding Status</h4>
                <p>Ensure all assigned institutions have completed verification checklists before July 1st.</p>
              </div>
            </div>
            <div className="ov-announcement">
              <div className="ov-announcement__icon">
                <Award size={16} strokeWidth={2} />
              </div>
              <div>
                <h4>New Integration Standard</h4>
                <p>Phase 5 preparation is active. Student tables will adapt CSV bulk data exports next week.</p>
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section className="ov-panel ov-panel--chart" variants={fadeUp}>
          <div className="ov-panel__header">
            <div>
              <p className="ov-panel__eyebrow">Performance</p>
              <h3>Registration Velocity</h3>
            </div>
          </div>
          <svg className="ov-chart" viewBox="0 0 320 140" role="img" aria-label="Registration velocity chart">
            <defs>
              <linearGradient id="ov-stroke-admin" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0F172A" />
                <stop offset="100%" stopColor="#F59E0B" />
              </linearGradient>
              <linearGradient id="ov-fill-admin" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="rgba(15,23,42,0.12)" />
                <stop offset="100%" stopColor="rgba(245,158,11,0.02)" />
              </linearGradient>
            </defs>
            <path
              d="M10 118 C50 110, 80 86, 120 72 S190 62, 220 32 S280 20, 310 10"
              stroke="url(#ov-stroke-admin)"
              strokeWidth="4"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M10 118 C50 110, 80 86, 120 72 S190 62, 220 32 S280 20, 310 10 L310 140 L10 140 Z"
              fill="url(#ov-fill-admin)"
            />
            <circle cx="10" cy="118" r="4" fill="#0F172A" />
            <circle cx="120" cy="72" r="4" fill="#0F172A" />
            <circle cx="220" cy="32" r="4" fill="#F59E0B" />
            <circle cx="310" cy="10" r="4" fill="#F59E0B" />
          </svg>
          <div className="ov-chart__legend">
            <span>Velocity Index: <strong>High</strong></span>
          </div>
        </motion.section>
      </div>
    </div>
    </motion.div>
  );
}

export default AdminOverview;
