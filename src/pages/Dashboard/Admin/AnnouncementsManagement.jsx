import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  ChevronDown,
  ChevronUp,
  Star,
  User,
  Clock,
  Eye,
  AlertTriangle,
  Info,
  CheckCircle,
} from 'lucide-react';
import PageHeader from '../../../components/dashboard/PageHeader';
import FilterBar from '../../../components/ui/enterprise/FilterBar';
import Badge from '../../../components/ui/enterprise/Badge';
import Modal from '../../../components/ui/enterprise/Modal';
import EmptyState from '../../../components/ui/enterprise/EmptyState';
import { announcementsFull } from '../../../data/enterpriseData';
import { useAuth } from '../../../context/AuthContext';
import './AnnouncementsManagement.css';

const priorityConfig = {
  high: { variant: 'red', icon: AlertTriangle, color: '#DC2626' },
  medium: { variant: 'orange', icon: Info, color: '#F59E0B' },
  low: { variant: 'emerald', icon: CheckCircle, color: '#10B981' },
};

const categoryOptions = ['Academic', 'System', 'Holiday', 'Exam', 'Workshop', 'General'];

function AnnouncementsManagement() {
  const { user } = useAuth();
  const [announcements, setAnnouncements] = useState(announcementsFull);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({});
  const [expandedId, setExpandedId] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [newAnnouncement, setNewAnnouncement] = useState({
    title: '',
    description: '',
    priority: 'medium',
    category: 'Academic',
    pinned: false,
  });

  const filtered = useMemo(() => {
    let data = [...announcements];
    if (searchTerm) {
      data = data.filter(
        (a) =>
          a.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          a.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          a.author.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (filters.priority) {
      data = data.filter((a) => a.priority === filters.priority);
    }
    if (filters.category) {
      data = data.filter((a) => a.category === filters.category);
    }
    data.sort((a, b) => {
      if (a.pinned && !b.pinned) return -1;
      if (!a.pinned && b.pinned) return 1;
      return new Date(b.date) - new Date(a.date);
    });
    return data;
  }, [announcements, searchTerm, filters]);

  const togglePin = (id) => {
    setAnnouncements((prev) =>
      prev.map((a) => (a.id === id ? { ...a, pinned: !a.pinned } : a))
    );
  };

  const handleCreate = () => {
    if (!newAnnouncement.title.trim() || !newAnnouncement.description.trim()) return;
    const ann = {
      id: `ann-${Date.now()}`,
      ...newAnnouncement,
      date: new Date().toISOString().split('T')[0],
      author: user?.name || 'Admin User',
      readBy: 0,
    };
    setAnnouncements((prev) => [ann, ...prev]);
    setNewAnnouncement({ title: '', description: '', priority: 'medium', category: 'Academic', pinned: false });
    setShowModal(false);
  };

  return (
    <motion.div
      className="am-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <PageHeader
        title="Announcements Management"
        subtitle="Create, manage, and broadcast announcements to all platform users."
        action={
          <button className="am-new-btn" onClick={() => setShowModal(true)}>
            <Plus size={16} /> New Announcement
          </button>
        }
      />

      <FilterBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        filters={[
          {
            key: 'priority',
            label: 'All Priorities',
            options: [
              { value: 'high', label: 'High' },
              { value: 'medium', label: 'Medium' },
              { value: 'low', label: 'Low' },
            ],
          },
          {
            key: 'category',
            label: 'All Categories',
            options: categoryOptions.map((c) => ({ value: c, label: c })),
          },
        ]}
        onFilterChange={setFilters}
        onClear={() => { setSearchTerm(''); setFilters({}); }}
      />

      <div className="am-list">
        {filtered.length === 0 ? (
          <EmptyState
            title="No announcements found"
            description="Try adjusting your filters or create a new announcement."
          />
        ) : (
          filtered.map((ann, i) => {
            const config = priorityConfig[ann.priority] || priorityConfig.medium;
            const isExpanded = expandedId === ann.id;
            return (
              <motion.div
                key={ann.id}
                className={`am-card ${ann.pinned ? 'am-card--pinned' : ''}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                layout
              >
                <div className="am-card__main" onClick={() => setExpandedId(isExpanded ? null : ann.id)}>
                  <div className="am-card__left">
                    {ann.pinned && (
                      <span className="am-card__pin-indicator">
                        <Star size={12} /> Pinned
                      </span>
                    )}
                    <div className="am-card__header-row">
                      <Badge variant={config.variant} size="sm" dot>
                        {ann.priority.charAt(0).toUpperCase() + ann.priority.slice(1)}
                      </Badge>
                      <Badge variant="neutral" size="sm">{ann.category}</Badge>
                    </div>
                    <h3 className="am-card__title">{ann.title}</h3>
                    <p className="am-card__description">
                      {isExpanded ? ann.description : ann.description.slice(0, 120) + (ann.description.length > 120 ? '...' : '')}
                    </p>
                    <div className="am-card__meta">
                      <span><User size={12} /> {ann.author}</span>
                      <span><Clock size={12} /> {ann.date}</span>
                      <span><Eye size={12} /> {ann.readBy} reads</span>
                    </div>
                  </div>
                  <div className="am-card__actions">
                    <button
                      className={`am-pin-btn ${ann.pinned ? 'am-pin-btn--active' : ''}`}
                      onClick={(e) => { e.stopPropagation(); togglePin(ann.id); }}
                      title={ann.pinned ? 'Unpin' : 'Pin'}
                    >
                      <Star size={14} />
                    </button>
                    <button className="am-expand-btn">
                      {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </button>
                  </div>
                </div>
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      className="am-card__expanded"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="am-card__expanded-content">
                        <p>{ann.description}</p>
                        <div className="am-card__expanded-footer">
                          <span>Published by {ann.author} on {ann.date}</span>
                          <span>{ann.readBy} users have read this announcement</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })
        )}
      </div>

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Create Announcement"
        size="md"
        footer={
          <div className="am-modal-footer">
            <button className="am-modal-cancel" onClick={() => setShowModal(false)}>Cancel</button>
            <button
              className="am-modal-submit"
              onClick={handleCreate}
              disabled={!newAnnouncement.title.trim() || !newAnnouncement.description.trim()}
            >
              Publish Announcement
            </button>
          </div>
        }
      >
        <div className="am-form">
          <div className="am-form__field">
            <label>Title</label>
            <input
              type="text"
              value={newAnnouncement.title}
              onChange={(e) => setNewAnnouncement((p) => ({ ...p, title: e.target.value }))}
              placeholder="Announcement title"
            />
          </div>
          <div className="am-form__field">
            <label>Description</label>
            <textarea
              rows={5}
              value={newAnnouncement.description}
              onChange={(e) => setNewAnnouncement((p) => ({ ...p, description: e.target.value }))}
              placeholder="Write your announcement here..."
            />
          </div>
          <div className="am-form__row">
            <div className="am-form__field">
              <label>Priority</label>
              <select
                value={newAnnouncement.priority}
                onChange={(e) => setNewAnnouncement((p) => ({ ...p, priority: e.target.value }))}
              >
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>
            <div className="am-form__field">
              <label>Category</label>
              <select
                value={newAnnouncement.category}
                onChange={(e) => setNewAnnouncement((p) => ({ ...p, category: e.target.value }))}
              >
                {categoryOptions.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="am-form__toggle-row">
            <label>
              <input
                type="checkbox"
                checked={newAnnouncement.pinned}
                onChange={(e) => setNewAnnouncement((p) => ({ ...p, pinned: e.target.checked }))}
              />
              Pin this announcement
            </label>
          </div>
        </div>
      </Modal>
    </motion.div>
  );
}

export default AnnouncementsManagement;
