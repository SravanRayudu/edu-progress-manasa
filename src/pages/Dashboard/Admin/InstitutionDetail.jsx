import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  ArrowLeft, MapPin, Star, Users, BookOpen, Layers,
  Calendar, Globe, Mail, Phone, Clock, Check, X,
  AlertCircle, Pencil, Shield, Bell, Settings, Award,
  DollarSign, Hash,
} from 'lucide-react';
import { institutions, teachers, classes } from '../../../data/mockData';
import { departments, notifications } from '../../../data/enterpriseData';
import Badge from '../../../components/ui/enterprise/Badge';
import Avatar from '../../../components/ui/enterprise/Avatar';
import EnterpriseTable from '../../../components/ui/enterprise/EnterpriseTable';
import './InstitutionDetail.css';

const fadeUp = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } },
};

const TABS = [
  { key: 'overview', label: 'Overview', icon: Layers },
  { key: 'members', label: 'Members', icon: Users },
  { key: 'timeline', label: 'Timeline', icon: Clock },
  { key: 'settings', label: 'Settings', icon: Settings },
];

const TIMELINE_ICONS = {
  enrollment: BookOpen,
  assignment: Check,
  attendance: X,
  grade: Award,
  payment: DollarSign,
  profile: Pencil,
  approval: Check,
  rejection: X,
  update: Pencil,
  announcement: Bell,
  login: Shield,
};

const TIMELINE_COLORS = {
  enrollment: '#0F172A',
  assignment: '#10B981',
  attendance: '#DC2626',
  grade: '#F59E0B',
  payment: '#334155',
  profile: '#6B7280',
  approval: '#10B981',
  rejection: '#DC2626',
  update: '#334155',
  announcement: '#F59E0B',
  login: '#0F172A',
};

const ACTIVITIES = [
  { id: 1, type: 'approval', message: 'New student registration approved', time: '2 hours ago', icon: 'check' },
  { id: 2, type: 'update', message: 'Department budget updated for Spring 2026', time: '5 hours ago', icon: 'edit' },
  { id: 3, type: 'announcement', message: 'Campus-wide announcement published', time: '1 day ago', icon: 'bell' },
  { id: 4, type: 'enrollment', message: '25 new students enrolled this week', time: '2 days ago', icon: 'book' },
  { id: 5, type: 'grade', message: 'Semester 1 final grades published', time: '3 days ago', icon: 'award' },
  { id: 6, type: 'login', message: 'Admin account accessed from new device', time: '4 days ago', icon: 'shield' },
  { id: 7, type: 'approval', message: 'Teacher contract renewed for Dr. Turing', time: '5 days ago', icon: 'check' },
  { id: 8, type: 'payment', message: 'Tuition fee batch processed: $48,000', time: '1 week ago', icon: 'dollar' },
];

function InstitutionDetail() {
  const navigate = useNavigate();
  const location = useLocation();
  const inst = location.state?.institution || institutions[0];
  const [activeTab, setActiveTab] = useState('overview');
  const [settingsForm, setSettingsForm] = useState({
    name: inst.name,
    email: `${inst.name.toLowerCase().replace(/\s+/g, '.')}@edu.com`,
    phone: '+1 (555) 000-0000',
    website: `https://${inst.name.toLowerCase().replace(/\s+/g, '')}.edu`,
    timezone: 'America/New_York',
    language: 'English',
    semesterStart: '2026-01-15',
    semesterEnd: '2026-05-30',
    maxStudents: '5000',
    allowPublicRegistration: true,
    emailNotifications: true,
    twoFactorAuth: false,
  });

  const instTeachers = useMemo(
    () => teachers.filter((t) => t.institution === inst.name),
    [inst.name]
  );

  const instDepartments = useMemo(
    () => departments.filter((d) => d.institution === inst.name),
    [inst.name]
  );

  const instClasses = useMemo(
    () => classes.filter((c) => c.institution === inst.name),
    [inst.name]
  );

  const memberColumns = [
    {
      key: 'name',
      label: 'Name',
      sortable: true,
      render: (val, row) => (
        <div className="inst-detail__member-cell">
          <Avatar name={val} size="sm" />
          <div>
            <strong>{val}</strong>
            <p>{row.email}</p>
          </div>
        </div>
      ),
    },
    { key: 'department', label: 'Department', sortable: true },
    { key: 'subject', label: 'Subject', sortable: true },
    { key: 'experience', label: 'Experience', sortable: true },
    {
      key: 'rating',
      label: 'Rating',
      sortable: true,
      render: (val) => (
        <span className="inst-detail__rating-cell">
          <Star size={14} strokeWidth={2} /> {val}
        </span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (val) => (
        <Badge variant={val === 'Active' ? 'success' : 'warning'} dot>{val}</Badge>
      ),
    },
  ];

  const handleSettingsChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSettingsForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const renderOverview = () => (
    <div className="inst-detail__overview">
      <div className="inst-detail__overview-main">
        <div className="inst-detail__section">
          <h3>About {inst.name}</h3>
          <p className="inst-detail__description">
            {inst.name} is a premier educational institution located in {inst.location}.
            Established in {inst.established}, it has been providing quality education for over{' '}
            {new Date().getFullYear() - inst.established} years. With {inst.students.toLocaleString()} students
            and {inst.teachers} faculty members across {inst.departments} departments, the institution
            continues to uphold its commitment to academic excellence and innovation.
          </p>
        </div>
        <div className="inst-detail__section">
          <h3>Quick Facts</h3>
          <div className="inst-detail__facts-grid">
            <div className="inst-detail__fact">
              <Calendar size={18} strokeWidth={2} className="inst-detail__fact-icon" />
              <div><span>Established</span><strong>{inst.established}</strong></div>
            </div>
            <div className="inst-detail__fact">
              <MapPin size={18} strokeWidth={2} className="inst-detail__fact-icon" />
              <div><span>Location</span><strong>{inst.location}</strong></div>
            </div>
            <div className="inst-detail__fact">
              <Users size={18} strokeWidth={2} className="inst-detail__fact-icon" />
              <div><span>Students</span><strong>{inst.students.toLocaleString()}</strong></div>
            </div>
            <div className="inst-detail__fact">
              <BookOpen size={18} strokeWidth={2} className="inst-detail__fact-icon" />
              <div><span>Faculty</span><strong>{inst.teachers} Members</strong></div>
            </div>
            <div className="inst-detail__fact">
              <Layers size={18} strokeWidth={2} className="inst-detail__fact-icon" />
              <div><span>Departments</span><strong>{inst.departments}</strong></div>
            </div>
            <div className="inst-detail__fact">
              <Star size={18} strokeWidth={2} className="inst-detail__fact-icon" />
              <div><span>Rating</span><strong>{inst.rating} / 5.0</strong></div>
            </div>
          </div>
        </div>
      </div>
      <div className="inst-detail__overview-aside">
        <div className="inst-detail__section">
          <h3>Departments</h3>
          <div className="inst-detail__dept-list">
            {instDepartments.length > 0 ? (
              instDepartments.map((dept) => (
                <div key={dept.id} className="inst-detail__dept-item">
                  <div className="inst-detail__dept-info">
                    <strong>{dept.name}</strong>
                    <span>Head: {dept.head}</span>
                  </div>
                  <div className="inst-detail__dept-meta">
                    <span>{dept.courses} courses</span>
                    <span>{dept.students} students</span>
                  </div>
                </div>
              ))
            ) : (
              <p className="inst-detail__empty-text">No department data available.</p>
            )}
          </div>
        </div>
        <div className="inst-detail__section">
          <h3>Active Classes</h3>
          <div className="inst-detail__class-list">
            {instClasses.length > 0 ? (
              instClasses.map((cls) => (
                <div key={cls.id} className="inst-detail__class-item">
                  <div className="inst-detail__class-info">
                    <strong>{cls.name}</strong>
                    <span>{cls.section} &middot; {cls.teacher}</span>
                  </div>
                  <Badge variant={cls.status === 'Active' ? 'success' : 'neutral'} size="sm">
                    {cls.students} students
                  </Badge>
                </div>
              ))
            ) : (
              <p className="inst-detail__empty-text">No class data available.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const renderMembers = () => (
    <div className="inst-detail__members">
      <div className="inst-detail__section">
        <h3>Faculty & Staff ({instTeachers.length})</h3>
        {instTeachers.length > 0 ? (
          <EnterpriseTable columns={memberColumns} data={instTeachers} />
        ) : (
          <p className="inst-detail__empty-text">No faculty members found for this institution.</p>
        )}
      </div>
    </div>
  );

  const renderTimeline = () => (
    <div className="inst-detail__timeline">
      {ACTIVITIES.map((activity, index) => {
        const IconComp = TIMELINE_ICONS[activity.icon] || Bell;
        const color = TIMELINE_COLORS[activity.type] || '#6B7280';
        return (
          <motion.div
            key={activity.id}
            className="inst-detail__timeline-item"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <div className="inst-detail__timeline-line">
              <div className="inst-detail__timeline-dot" style={{ background: `${color}20`, color }}>
                <IconComp size={16} strokeWidth={2} />
              </div>
              {index < ACTIVITIES.length - 1 && <div className="inst-detail__timeline-connector" />}
            </div>
            <div className="inst-detail__timeline-content">
              <p className="inst-detail__timeline-message">{activity.message}</p>
              <span className="inst-detail__timeline-time">{activity.time}</span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );

  const renderSettings = () => (
    <div className="inst-detail__settings">
      <div className="inst-detail__section">
        <h3>Institution Information</h3>
        <div className="inst-detail__settings-form">
          <div className="inst-detail__form-row">
            <div className="inst-detail__form-group">
              <label>Institution Name</label>
              <input type="text" name="name" value={settingsForm.name} onChange={handleSettingsChange} />
            </div>
            <div className="inst-detail__form-group">
              <label>Contact Email</label>
              <input type="email" name="email" value={settingsForm.email} onChange={handleSettingsChange} />
            </div>
          </div>
          <div className="inst-detail__form-row">
            <div className="inst-detail__form-group">
              <label>Phone Number</label>
              <input type="tel" name="phone" value={settingsForm.phone} onChange={handleSettingsChange} />
            </div>
            <div className="inst-detail__form-group">
              <label>Website</label>
              <input type="url" name="website" value={settingsForm.website} onChange={handleSettingsChange} />
            </div>
          </div>
        </div>
      </div>
      <div className="inst-detail__section">
        <h3>Academic Settings</h3>
        <div className="inst-detail__settings-form">
          <div className="inst-detail__form-row">
            <div className="inst-detail__form-group">
              <label>Timezone</label>
              <select name="timezone" value={settingsForm.timezone} onChange={handleSettingsChange}>
                <option value="America/New_York">Eastern Time (ET)</option>
                <option value="America/Chicago">Central Time (CT)</option>
                <option value="America/Denver">Mountain Time (MT)</option>
                <option value="America/Los_Angeles">Pacific Time (PT)</option>
                <option value="UTC">UTC</option>
              </select>
            </div>
            <div className="inst-detail__form-group">
              <label>Language</label>
              <select name="language" value={settingsForm.language} onChange={handleSettingsChange}>
                <option value="English">English</option>
                <option value="Spanish">Spanish</option>
                <option value="French">French</option>
                <option value="German">German</option>
              </select>
            </div>
          </div>
          <div className="inst-detail__form-row">
            <div className="inst-detail__form-group">
              <label>Semester Start Date</label>
              <input type="date" name="semesterStart" value={settingsForm.semesterStart} onChange={handleSettingsChange} />
            </div>
            <div className="inst-detail__form-group">
              <label>Semester End Date</label>
              <input type="date" name="semesterEnd" value={settingsForm.semesterEnd} onChange={handleSettingsChange} />
            </div>
          </div>
          <div className="inst-detail__form-group">
            <label>Max Students Capacity</label>
            <input type="number" name="maxStudents" value={settingsForm.maxStudents} onChange={handleSettingsChange} />
          </div>
        </div>
      </div>
      <div className="inst-detail__section">
        <h3>Security & Notifications</h3>
        <div className="inst-detail__toggles">
          <label className="inst-detail__toggle">
            <div className="inst-detail__toggle-info">
              <Globe size={18} strokeWidth={2} />
              <div><strong>Public Registration</strong><span>Allow students to register without admin approval</span></div>
            </div>
            <input type="checkbox" name="allowPublicRegistration" checked={settingsForm.allowPublicRegistration} onChange={handleSettingsChange} className="inst-detail__toggle-input" />
            <span className={`inst-detail__toggle-slider ${settingsForm.allowPublicRegistration ? 'inst-detail__toggle-slider--active' : ''}`} />
          </label>
          <label className="inst-detail__toggle">
            <div className="inst-detail__toggle-info">
              <Bell size={18} strokeWidth={2} />
              <div><strong>Email Notifications</strong><span>Send email notifications for important events</span></div>
            </div>
            <input type="checkbox" name="emailNotifications" checked={settingsForm.emailNotifications} onChange={handleSettingsChange} className="inst-detail__toggle-input" />
            <span className={`inst-detail__toggle-slider ${settingsForm.emailNotifications ? 'inst-detail__toggle-slider--active' : ''}`} />
          </label>
          <label className="inst-detail__toggle">
            <div className="inst-detail__toggle-info">
              <Shield size={18} strokeWidth={2} />
              <div><strong>Two-Factor Authentication</strong><span>Require 2FA for admin accounts</span></div>
            </div>
            <input type="checkbox" name="twoFactorAuth" checked={settingsForm.twoFactorAuth} onChange={handleSettingsChange} className="inst-detail__toggle-input" />
            <span className={`inst-detail__toggle-slider ${settingsForm.twoFactorAuth ? 'inst-detail__toggle-slider--active' : ''}`} />
          </label>
        </div>
      </div>
      <div className="inst-detail__settings-actions">
        <button className="inst-detail__btn inst-detail__btn--outline">Reset to Defaults</button>
        <button className="inst-detail__btn inst-detail__btn--primary">Save Settings</button>
      </div>
    </div>
  );

  const tabContent = {
    overview: renderOverview,
    members: renderMembers,
    timeline: renderTimeline,
    settings: renderSettings,
  };

  return (
    <motion.div
      className="inst-detail"
      initial="hidden"
      animate="show"
      variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } }}
    >
      <motion.div variants={fadeUp}>
        <button className="inst-detail__back" onClick={() => navigate('/dashboard/admin/institutions')}>
          <ArrowLeft size={18} strokeWidth={2} /> Back to Institutions
        </button>
      </motion.div>

      <motion.div
        className="inst-detail__banner"
        style={{ background: `linear-gradient(135deg, ${inst.color}, ${inst.color}cc, ${inst.color}88)` }}
        variants={fadeUp}
      >
        <div className="inst-detail__banner-content">
          <div className="inst-detail__banner-logo" style={{ background: `${inst.color}30` }}>
            <BookOpen size={32} strokeWidth={2} />
          </div>
          <div className="inst-detail__banner-info">
            <h1>{inst.name}</h1>
            <p className="inst-detail__banner-location">
              <MapPin size={16} strokeWidth={2} /> {inst.location}
            </p>
            <div className="inst-detail__banner-meta">
              <span className="inst-detail__banner-rating">
                <Star size={16} strokeWidth={2} /> {inst.rating}
              </span>
              <Badge variant={inst.status === 'Active' ? 'success' : 'warning'} dot>{inst.status}</Badge>
              <span className="inst-detail__banner-est">
                <Calendar size={16} strokeWidth={2} /> Est. {inst.established}
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div className="inst-detail__stats-row" variants={fadeUp}>
        <div className="inst-detail__stat-card">
          <Users size={22} strokeWidth={2} className="inst-detail__stat-icon inst-detail__stat-icon--blue" />
          <div><span className="inst-detail__stat-value">{inst.students.toLocaleString()}</span><span className="inst-detail__stat-label">Students</span></div>
        </div>
        <div className="inst-detail__stat-card">
          <BookOpen size={22} strokeWidth={2} className="inst-detail__stat-icon inst-detail__stat-icon--emerald" />
          <div><span className="inst-detail__stat-value">{inst.teachers}</span><span className="inst-detail__stat-label">Teachers</span></div>
        </div>
        <div className="inst-detail__stat-card">
          <Layers size={22} strokeWidth={2} className="inst-detail__stat-icon inst-detail__stat-icon--violet" />
          <div><span className="inst-detail__stat-value">{inst.departments}</span><span className="inst-detail__stat-label">Departments</span></div>
        </div>
        <div className="inst-detail__stat-card">
          <BookOpen size={22} strokeWidth={2} className="inst-detail__stat-icon inst-detail__stat-icon--orange" />
          <div><span className="inst-detail__stat-value">{instDepartments.reduce((a, d) => a + d.courses, 0)}</span><span className="inst-detail__stat-label">Courses</span></div>
        </div>
      </motion.div>

      <motion.div className="inst-detail__tabs" variants={fadeUp}>
        {TABS.map((tab) => {
          const TabIcon = tab.icon;
          return (
            <button
              key={tab.key}
              className={`inst-detail__tab ${activeTab === tab.key ? 'inst-detail__tab--active' : ''}`}
              onClick={() => setActiveTab(tab.key)}
            >
              <TabIcon size={16} strokeWidth={2} /> {tab.label}
            </button>
          );
        })}
      </motion.div>

      <motion.div className="inst-detail__content" variants={fadeUp}>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {tabContent[activeTab]()}
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

export default InstitutionDetail;
