import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bell,
  Check,
  CheckCircle,
  AlertTriangle,
  Info,
  Clock,
  Filter,
  X,
  User,
  BookOpen,
  Award,
  Settings,
  MessageSquare,
} from 'lucide-react';
import PageHeader from '../../../components/dashboard/PageHeader';
import StatsCard from '../../../components/dashboard/StatsCard';
import FilterBar from '../../../components/ui/enterprise/FilterBar';
import Badge from '../../../components/ui/enterprise/Badge';
import EmptyState from '../../../components/ui/enterprise/EmptyState';
import { notifications as initialNotifications } from '../../../data/enterpriseData';
import './NotificationsPage.css';

const categoryIcons = {
  student: User,
  exam: Award,
  assignment: BookOpen,
  system: Settings,
  attendance: Clock,
  announcement: Bell,
};

const typeConfig = {
  info: { variant: 'blue', icon: Info, color: '#3B82F6' },
  success: { variant: 'emerald', icon: CheckCircle, color: '#10B981' },
  warning: { variant: 'orange', icon: AlertTriangle, color: '#F59E0B' },
  error: { variant: 'red', icon: X, color: '#DC2626' },
};

function NotificationsPage() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [filters, setFilters] = useState({});
  const [searchTerm, setSearchTerm] = useState('');

  const total = notifications.length;
  const unread = notifications.filter((n) => !n.read).length;
  const read = total - unread;

  const filtered = useMemo(() => {
    let data = [...notifications];
    if (searchTerm) {
      data = data.filter(
        (n) =>
          n.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          n.message.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (filters.category) {
      data = data.filter((n) => n.category === filters.category);
    }
    if (filters.readStatus) {
      data = data.filter((n) =>
        filters.readStatus === 'unread' ? !n.read : n.read
      );
    }
    return data;
  }, [notifications, searchTerm, filters]);

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <motion.div
      className="np-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <PageHeader
        title="Notification Center"
        subtitle="View and manage all system notifications and alerts."
        action={
          <button className="np-mark-all-btn" onClick={markAllRead} disabled={unread === 0}>
            <CheckCircle size={16} /> Mark All Read
          </button>
        }
      />

      <div className="np-stats">
        <StatsCard icon={Bell} label="Total Notifications" value={total} change="All time" accent="violet" delay={0} />
        <StatsCard icon={AlertTriangle} label="Unread" value={unread} change={unread > 0 ? 'Action needed' : 'All caught up'} accent={unread > 0 ? 'orange' : 'emerald'} delay={0.08} />
        <StatsCard icon={CheckCircle} label="Read" value={read} change={`${total > 0 ? ((read / total) * 100).toFixed(0) : 0}% read`} accent="blue" delay={0.16} />
      </div>

      <FilterBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        filters={[
          {
            key: 'category',
            label: 'All Categories',
            options: [
              { value: 'student', label: 'Student' },
              { value: 'exam', label: 'Exam' },
              { value: 'assignment', label: 'Assignment' },
              { value: 'system', label: 'System' },
              { value: 'attendance', label: 'Attendance' },
              { value: 'announcement', label: 'Announcement' },
            ],
          },
          {
            key: 'readStatus',
            label: 'All Status',
            options: [
              { value: 'unread', label: 'Unread' },
              { value: 'read', label: 'Read' },
            ],
          },
        ]}
        onFilterChange={setFilters}
        onClear={() => { setSearchTerm(''); setFilters({}); }}
      />

      <div className="np-list">
        {filtered.length === 0 ? (
          <EmptyState
            icon={Bell}
            title="No notifications found"
            description="You're all caught up! Check back later for new alerts."
          />
        ) : (
          filtered.map((notif, i) => {
            const config = typeConfig[notif.type] || typeConfig.info;
            const CategoryIcon = categoryIcons[notif.category] || Bell;
            return (
              <motion.div
                key={notif.id}
                className={`np-item ${!notif.read ? 'np-item--unread' : ''}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                onClick={() => markAsRead(notif.id)}
                whileHover={{ x: 3 }}
              >
                <div className="np-item__icon" style={{ background: `${config.color}15`, color: config.color }}>
                  <CategoryIcon size={18} />
                </div>
                <div className="np-item__content">
                  <div className="np-item__header">
                    <h4>{notif.title}</h4>
                    {!notif.read && <span className="np-item__unread-dot" />}
                  </div>
                  <p className="np-item__message">{notif.message}</p>
                  <div className="np-item__footer">
                    <span className="np-item__date">
                      <Clock size={12} /> {notif.date}
                    </span>
                    <Badge variant={config.variant} size="sm">
                      {notif.category}
                    </Badge>
                  </div>
                </div>
              </motion.div>
            );
          })
        )}
      </div>
    </motion.div>
  );
}

export default NotificationsPage;
