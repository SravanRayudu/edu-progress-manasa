import { useEffect, useRef, useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BarChart3,
  Bell,
  BookOpen,
  Calendar,
  ChevronDown,
  Home,
  Layers,
  LogOut,
  MessageSquare,
  Moon,
  Search,
  Settings,
  User,
  Users,
  CheckCircle,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import './DashboardLayout.css';

/* ─── Dock Navigation Items ─── */
const adminDockItems = [
  { icon: Home, label: 'Dashboard', path: '/dashboard/admin' },
  { icon: Search, label: 'Search', path: '/dashboard/admin/search' },
  { icon: Users, label: 'Students', path: '/dashboard/admin/student-management' },
  { icon: BookOpen, label: 'Academics', path: '/dashboard/admin/academics' },
  { icon: Bell, label: 'Notifications', path: '/dashboard/admin/notifications' },
  { icon: Settings, label: 'Settings', path: '/dashboard/admin/settings' },
];

const studentDockItems = [
  { icon: Home, label: 'Dashboard', path: '/dashboard/student' },
  { icon: Layers, label: 'Courses', path: '/dashboard/student/institutions' },
  { icon: User, label: 'Profile', path: '/dashboard/student/profile' },
  { icon: BarChart3, label: 'Results', path: '/dashboard/student/results' },
  { icon: Calendar, label: 'Attendance', path: '/dashboard/student/attendance' },
  { icon: CheckCircle, label: 'Assignments', path: '/dashboard/student/assignments' },
];

/* ─── Profile Dropdown Animation Variants ─── */
const dropdownVariants = {
  hidden: { opacity: 0, y: -8, scale: 0.96, pointerEvents: 'none' },
  visible: { opacity: 1, y: 0, scale: 1, pointerEvents: 'auto' },
};

/* ─── Page Transition Wrapper ─── */
const pageTransition = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
  transition: { duration: 0.28, ease: 'easeOut' },
};

function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const isUserAdmin = user?.role === 'admin';

  /* Profile dropdown state */
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);

  /* Close profile dropdown when clicking outside */
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  /* Logout handler */
  const handleLogout = () => {
    logout();
    navigate('/');
  };

  /* User display info */
  const displayName = user?.name || 'Admin User';
  const displayEmail = user?.email || 'admin@edutrack.com';
  const avatarLetter = displayName.charAt(0).toUpperCase();

  const dockItems = isUserAdmin ? adminDockItems : studentDockItems;

  return (
    <div className="dl-shell">
      {/* ─── Main Content Area ─── */}
      <div className="dl-main">
        {/* ─── Top Bar ─── */}
        <header className="dl-topbar" role="banner">
          <div className="dl-topbar__left">
            {/* Search */}
            <label className="dl-search" htmlFor="dl-search-input">
              <Search />
              <input
                id="dl-search-input"
                type="text"
                placeholder="Search anything..."
                aria-label="Search"
              />
            </label>
          </div>

          <div className="dl-topbar__right">
            {/* Notification Bell */}
            <button
              type="button"
              className="dl-topbar__icon-btn"
              aria-label="Notifications"
            >
              <Bell />
              <span className="dl-topbar__badge">3</span>
            </button>

            {/* Messages */}
            <button
              type="button"
              className="dl-topbar__icon-btn"
              aria-label="Messages"
            >
              <MessageSquare />
              <span className="dl-topbar__badge">5</span>
            </button>

            {/* Theme Toggle */}
            <button
              type="button"
              className="dl-topbar__icon-btn"
              aria-label="Toggle theme"
            >
              <Moon />
            </button>

            {/* Profile Dropdown */}
            <div className="dl-profile" ref={profileRef}>
              <button
                type="button"
                className="dl-profile__trigger"
                onClick={() => setProfileOpen((prev) => !prev)}
                aria-expanded={profileOpen}
                aria-haspopup="true"
                aria-label="Profile menu"
              >
                <div className="dl-profile__avatar">{avatarLetter}</div>
                <div className="dl-profile__info">
                  <strong>{displayName}</strong>
                  <p>{user?.role === 'admin' ? 'Administrator' : 'Student'}</p>
                </div>
                <ChevronDown
                  className={`dl-profile__chevron ${profileOpen ? 'dl-profile__chevron--open' : ''}`}
                />
              </button>

              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    className="dl-dropdown"
                    variants={dropdownVariants}
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                  >
                    <div className="dl-dropdown__header">
                      <div className="dl-profile__avatar dl-profile__avatar--lg">
                        {avatarLetter}
                      </div>
                      <div>
                        <strong>{displayName}</strong>
                        <p>{displayEmail}</p>
                      </div>
                    </div>
                    <div className="dl-dropdown__divider" />
                    <button
                      type="button"
                      className="dl-dropdown__item"
                      onClick={() => {
                        setProfileOpen(false);
                        navigate(isUserAdmin ? '/dashboard/admin/profile' : '/dashboard/student/profile');
                      }}
                    >
                      <User /> Profile
                    </button>
                    <button
                      type="button"
                      className="dl-dropdown__item"
                      onClick={() => {
                        setProfileOpen(false);
                        navigate(isUserAdmin ? '/dashboard/admin/settings' : '/dashboard/student/profile');
                      }}
                    >
                      <Settings /> Settings
                    </button>
                    <div className="dl-dropdown__divider" />
                    <button
                      type="button"
                      className="dl-dropdown__item dl-dropdown__item--danger"
                      onClick={handleLogout}
                    >
                      <LogOut /> Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* ─── Page Content (nested routes render here) ─── */}
        <main className="dl-content">
          <motion.div {...pageTransition} key={location.pathname}>
            <Outlet />
          </motion.div>
        </main>
      </div>

      {/* ─── Bottom Navigation Dock ─── */}
      <nav className="dl-dock" aria-label="Main navigation">
        {dockItems.map(({ icon: Icon, label, path }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/dashboard/admin' || path === '/dashboard/student'}
            className={({ isActive }) =>
              `dl-dock__item ${isActive ? 'dl-dock__item--active' : ''}`
            }
          >
            <Icon />
            <span className="dl-dock__tooltip">{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}

export default DashboardLayout;
