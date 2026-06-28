import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  BarChart3,
  Bell,
  BookOpen,
  Calendar,
  CheckCircle,
  ChevronRight,
  FileText,
  Home,
  Layers,
  LogOut,
  Menu,
  MessageSquare,
  Moon,
  Plus,
  Search,
  Settings,
  Shield,
  TrendingUp,
  Users,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Dashboard.css';

const navItems = [
  { icon: Home, label: 'Dashboard', active: true },
  { icon: Users, label: 'Students' },
  { icon: Calendar, label: 'Attendance' },
  { icon: BookOpen, label: 'Classes' },
  { icon: FileText, label: 'Reports' },
  { icon: BarChart3, label: 'Analytics' },
  { icon: Settings, label: 'Settings' },
];

const stats = [
  { label: 'Total Students', value: '1,248', change: '+12.4%', accent: 'violet', icon: Users },
  { label: 'Attendance', value: '96%', change: '+3.1%', accent: 'blue', icon: Shield },
  { label: 'Average Marks', value: '78.6%', change: '+4.2%', accent: 'orange', icon: TrendingUp },
  { label: 'Total Classes', value: '36', change: '+2 new', accent: 'green', icon: Layers },
];

const adminQuickActions = [
  { title: 'Add Student', subtitle: 'Create a new profile', icon: Plus, accent: 'violet' },
  { title: 'Manage Attendance', subtitle: 'Track daily presence', icon: CheckCircle, accent: 'blue' },
  { title: 'Generate Report', subtitle: 'Prepare weekly insights', icon: FileText, accent: 'orange' },
  { title: 'View Classes', subtitle: 'Browse scheduled sessions', icon: BookOpen, accent: 'green' },
];

const studentQuickActions = [
  { title: 'My Classes', subtitle: 'Open your timetable', icon: BookOpen, accent: 'violet' },
  { title: 'Attendance', subtitle: 'Check your presence', icon: CheckCircle, accent: 'blue' },
  { title: 'Assignments', subtitle: 'Review pending work', icon: FileText, accent: 'orange' },
  { title: 'Messages', subtitle: 'See faculty updates', icon: MessageSquare, accent: 'green' },
];

const adminActivities = [
  { title: 'Student Added', detail: 'Aisha Khan enrolled in Computer Science', time: '10 min ago' },
  { title: 'Attendance Updated', detail: 'Morning attendance synced for 24 classes', time: '45 min ago' },
  { title: 'Report Generated', detail: 'Weekly performance report is ready', time: '1 hr ago' },
  { title: 'Class Created', detail: 'New robotics workshop scheduled', time: '3 hrs ago' },
];

const studentActivities = [
  { title: 'Class Reminder', detail: 'Advanced Math starts in 30 minutes', time: '10 min ago' },
  { title: 'Assignment Due', detail: 'Physics project is due tomorrow', time: '45 min ago' },
  { title: 'Attendance Updated', detail: 'Your attendance is currently on track', time: '1 hr ago' },
  { title: 'Faculty Message', detail: 'New study guide shared in the portal', time: '3 hrs ago' },
];

const adminEvents = ['Mid Term Exam', 'Science Fair', 'Parents Meeting', 'Upcoming Holidays'];
const studentEvents = ['Math Quiz', 'Lab Session', 'Library Review', 'Campus Event'];
const announcements = [
  { title: 'System Maintenance', detail: 'Scheduled at 10 PM tonight' },
  { title: 'New Faculty Portal', detail: 'Available from next week' },
];

const students = [
  { name: 'Aisha Khan', roll: 'CS-102', department: 'Computer Science', marks: '92%', attendance: '98%', status: 'Excellent' },
  { name: 'Rohan Mehta', roll: 'EE-118', department: 'Electrical', marks: '84%', attendance: '91%', status: 'Active' },
  { name: 'Sara Noor', roll: 'BA-220', department: 'Business', marks: '76%', attendance: '88%', status: 'Active' },
];

function StatCard({ icon: Icon, label, value, change, accent }) {
  return (
    <motion.article
      className={`stat-card stat-card--${accent}`}
      whileHover={{ y: -3, scale: 1.005 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
    >
      <div className="stat-card__icon">
        <Icon size={20} />
      </div>
      <div>
        <p className="stat-card__label">{label}</p>
        <h3>{value}</h3>
        <span>{change}</span>
      </div>
    </motion.article>
  );
}

function QuickActionCard({ icon: Icon, title, subtitle, accent }) {
  return (
    <motion.button
      type="button"
      className={`quick-action quick-action--${accent}`}
      whileHover={{ y: -2, scale: 1.005 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
    >
      <div className="quick-action__icon">
        <Icon size={18} />
      </div>
      <div>
        <h4>{title}</h4>
        <p>{subtitle}</p>
      </div>
      <ChevronRight size={16} />
    </motion.button>
  );
}

function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(() => (typeof window !== 'undefined' ? window.innerWidth > 960 : true));

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 960) {
        setSidebarOpen(true);
      } else {
        setSidebarOpen(false);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isAdmin = user?.role === 'admin';
  const heroContent = isAdmin
    ? {
        eyebrow: 'Admin Control Center',
        title: 'Manage your institution efficiently from one place.',
        description: 'Track performance, handle operations, and keep your campus moving with clarity.',
        summaryPrimary: '24',
        summarySecondary: 'Classes scheduled',
        secondaryMetric: '9',
        secondaryLabel: 'Pending tasks',
      }
    : {
        eyebrow: 'Student Learning Hub',
        title: 'Stay on top of classes, progress, and updates.',
        description: 'Review schedules, keep an eye on attendance, and stay close to your goals.',
        summaryPrimary: '5',
        summarySecondary: 'Classes today',
        secondaryMetric: '2',
        secondaryLabel: 'Assignments due',
      };
  const quickActions = isAdmin ? adminQuickActions : studentQuickActions;
  const activities = isAdmin ? adminActivities : studentActivities;
  const upcomingEvents = isAdmin ? adminEvents : studentEvents;

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="dashboard-shell">
      {sidebarOpen && <button type="button" className="dashboard-overlay" aria-label="Close sidebar" onClick={() => setSidebarOpen(false)} />}

      <aside className={`dashboard-sidebar ${sidebarOpen ? 'dashboard-sidebar--open' : 'dashboard-sidebar--closed'}`}>
        <div className="dashboard-sidebar__top">
          <div className="dashboard-brand">
            <div className="dashboard-brand__icon">E</div>
            <div>
              <h2>EduTrack</h2>
              <p>Campus Console</p>
            </div>
          </div>
          <button type="button" className="dashboard-close" aria-label="Close menu" onClick={() => setSidebarOpen(false)}>
            <Menu size={18} />
          </button>
        </div>

        <nav className="dashboard-nav" aria-label="Dashboard navigation">
          {navItems.map(({ icon: Icon, label, active }) => (
            <button key={label} type="button" className={`dashboard-nav__item ${active ? 'dashboard-nav__item--active' : ''}`}>
              <Icon size={18} />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="dashboard-sidebar__footer">
          <button type="button" className="dashboard-logout" onClick={handleLogout}>
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <div className="dashboard-main">
        <header className="dashboard-topbar">
          <div className="dashboard-topbar__left">
            <button type="button" className="dashboard-hamburger" aria-label="Open sidebar" onClick={() => setSidebarOpen(true)}>
              <Menu size={18} />
            </button>
            <div>
              <p className="dashboard-topbar__eyebrow">Premium Workspace</p>
              <h1>Welcome Back, {user?.role === 'admin' ? 'Admin' : 'Student'} 👋</h1>
            </div>
          </div>

          <div className="dashboard-topbar__actions">
            <label className="dashboard-search" htmlFor="dashboard-search">
              <Search size={16} />
              <input id="dashboard-search" type="text" placeholder="Search" aria-label="Search" />
            </label>
            <button type="button" className="dashboard-icon-button" aria-label="Notifications">
              <Bell size={18} />
            </button>
            <button type="button" className="dashboard-icon-button" aria-label="Messages">
              <MessageSquare size={18} />
            </button>
            <button type="button" className="dashboard-icon-button" aria-label="Theme">
              <Moon size={18} />
            </button>
            <div className="dashboard-profile">
              <div className="dashboard-profile__avatar">A</div>
              <div>
                <strong>{user?.name || 'Admin'}</strong>
                <p>{user?.email || 'admin@edutrack.com'}</p>
              </div>
            </div>
          </div>
        </header>

        <main className="dashboard-content">
          <motion.section className="dashboard-hero" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
            <div className="dashboard-hero__content">
              <p className="dashboard-hero__eyebrow">{today}</p>
              <span className="dashboard-role-pill">{heroContent.eyebrow}</span>
              <h2>{heroContent.title}</h2>
              <p>{heroContent.description}</p>
              <div className="dashboard-hero__chips">
                <span><Shield size={14} /> Secure Access</span>
                <span><Activity size={14} /> Live Overview</span>
              </div>
            </div>
            <div className="dashboard-hero__card">
              <p className="dashboard-hero__card-title">Today Summary</p>
              <div className="dashboard-hero__card-metric">
                <strong>{heroContent.summaryPrimary}</strong>
                <span>{heroContent.summarySecondary}</span>
              </div>
              <div className="dashboard-hero__card-metric">
                <strong>{heroContent.secondaryMetric}</strong>
                <span>{heroContent.secondaryLabel}</span>
              </div>
            </div>
          </motion.section>

          <section className="stats-grid" aria-label="Key statistics">
            {stats.map((stat) => (
              <StatCard key={stat.label} {...stat} />
            ))}
          </section>

          <section className="dashboard-grid dashboard-grid--two">
            <div className="panel panel--wide">
              <div className="panel__header">
                <div>
                  <p className="panel__eyebrow">Quick access</p>
                  <h3>Quick Actions</h3>
                </div>
              </div>
              <div className="quick-actions-grid">
                {quickActions.map((action) => (
                  <QuickActionCard key={action.title} {...action} />
                ))}
              </div>
            </div>

            <div className="panel">
              <div className="panel__header">
                <div>
                  <p className="panel__eyebrow">Stream</p>
                  <h3>Recent Activity</h3>
                </div>
              </div>
              <div className="activity-timeline">
                {activities.map((item) => (
                  <div key={item.title} className="activity-item">
                    <div className="activity-item__dot" />
                    <div>
                      <h4>{item.title}</h4>
                      <p>{item.detail}</p>
                      <span>{item.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="dashboard-grid dashboard-grid--three">
            <div className="panel">
              <div className="panel__header">
                <div>
                  <p className="panel__eyebrow">Calendar</p>
                  <h3>Upcoming Events</h3>
                </div>
              </div>
              <div className="event-list">
                {upcomingEvents.map((event) => (
                  <div key={event} className="event-pill">
                    <Calendar size={16} />
                    <span>{event}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="panel">
              <div className="panel__header">
                <div>
                  <p className="panel__eyebrow">Updates</p>
                  <h3>Announcements</h3>
                </div>
              </div>
              <div className="announcement-list">
                {announcements.map((item) => (
                  <div key={item.title} className="announcement-card">
                    <h4>{item.title}</h4>
                    <p>{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="panel panel--performance">
              <div className="panel__header">
                <div>
                  <p className="panel__eyebrow">Performance</p>
                  <h3>Attendance Trend</h3>
                </div>
              </div>
              <svg className="performance-chart" viewBox="0 0 320 140" role="img" aria-label="Placeholder attendance trend chart">
                <path d="M10 108 C50 100, 80 76, 120 82 S190 92, 220 62 S280 24, 310 22" stroke="url(#stroke)" strokeWidth="5" fill="none" strokeLinecap="round" />
                <path d="M10 108 C50 100, 80 76, 120 82 S190 92, 220 62 S280 24, 310 22 L310 140 L10 140 Z" fill="url(#fill)" />
                <defs>
                  <linearGradient id="stroke" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#0F172A" />
                    <stop offset="100%" stopColor="#1E293B" />
                  </linearGradient>
                  <linearGradient id="fill" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="rgba(15,23,42,0.12)" />
                    <stop offset="100%" stopColor="rgba(15,23,42,0.02)" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </section>

          <section className="dashboard-grid dashboard-grid--bottom">
            <div className="panel panel--table">
              <div className="panel__header">
                <div>
                  <p className="panel__eyebrow">Directory</p>
                  <h3>Recent Students</h3>
                </div>
              </div>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Student</th>
                      <th>Roll No</th>
                      <th>Department</th>
                      <th>Marks</th>
                      <th>Attendance</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map((student) => (
                      <tr key={student.roll}>
                        <td>
                          <div className="table-user">
                            <div className="table-user__avatar">{student.name.charAt(0)}</div>
                            <div>
                              <strong>{student.name}</strong>
                              <p>Active profile</p>
                            </div>
                          </div>
                        </td>
                        <td>{student.roll}</td>
                        <td>{student.department}</td>
                        <td>{student.marks}</td>
                        <td>{student.attendance}</td>
                        <td><span className="status-badge">{student.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="panel panel--profile">
              <div className="panel__header">
                <div>
                  <p className="panel__eyebrow">Account</p>
                  <h3>Admin Profile</h3>
                </div>
              </div>
              <div className="profile-card">
                <div className="profile-card__avatar">A</div>
                <h4>{user?.name || 'Admin User'}</h4>
                <p>{user?.email || 'admin@edutrack.com'}</p>
                <span>Institution Administrator</span>
                <button type="button" className="profile-card__button">
                  <Settings size={16} />
                  Quick Settings
                </button>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
