import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  User,
  Mail,
  Phone,
  MapPin,
  Pencil,
  Lock,
  Shield,
  Clock,
  Check,
  Globe,
  Activity,
} from 'lucide-react';
import PageHeader from '../../../components/dashboard/PageHeader';
import Tab from '../../../components/ui/enterprise/Tab';
import Badge from '../../../components/ui/enterprise/Badge';
import { useAuth } from '../../../context/AuthContext';
import { studentTimeline } from '../../../data/enterpriseData';
import './AdminProfile.css';

const tabs = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'activity', label: 'Activity', icon: Activity },
  { id: 'security', label: 'Security', icon: Shield },
];

const activityIcons = {
  enrollment: Globe,
  assignment: Check,
  attendance: Clock,
  grade: Check,
  payment: Globe,
  profile: Pencil,
};

function AdminProfile() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [profileForm, setProfileForm] = useState({
    name: user?.name || 'Admin User',
    email: user?.email || 'admin@edutrack.com',
    phone: '+1 (555) 123-4567',
    bio: 'Platform administrator with 5+ years of experience in educational technology management.',
    address: '123 Education Lane, San Francisco, CA 94102',
  });
  const [passwordForm, setPasswordForm] = useState({ current: '', newPass: '', confirm: '' });
  const [twoFactor, setTwoFactor] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleProfileSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handlePasswordSave = () => {
    setPasswordForm({ current: '', newPass: '', confirm: '' });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const sessions = [
    { id: 1, device: 'Chrome on Windows', ip: '192.168.1.1', lastActive: '2 minutes ago', current: true },
    { id: 2, device: 'Safari on iPhone', ip: '10.0.0.42', lastActive: '3 hours ago', current: false },
    { id: 3, device: 'Firefox on Linux', ip: '172.16.0.8', lastActive: '2 days ago', current: false },
  ];

  const renderProfile = () => (
    <div className="ap-profile-form">
      <div className="ap-form-grid">
        <div className="ap-form-field">
          <label><User size={16} /> Full Name</label>
          <input
            type="text"
            value={profileForm.name}
            onChange={(e) => setProfileForm((p) => ({ ...p, name: e.target.value }))}
          />
        </div>
        <div className="ap-form-field">
          <label><Mail size={16} /> Email Address</label>
          <input
            type="email"
            value={profileForm.email}
            onChange={(e) => setProfileForm((p) => ({ ...p, email: e.target.value }))}
          />
        </div>
        <div className="ap-form-field">
          <label><Phone size={16} /> Phone Number</label>
          <input
            type="tel"
            value={profileForm.phone}
            onChange={(e) => setProfileForm((p) => ({ ...p, phone: e.target.value }))}
          />
        </div>
        <div className="ap-form-field">
          <label><MapPin size={16} /> Address</label>
          <input
            type="text"
            value={profileForm.address}
            onChange={(e) => setProfileForm((p) => ({ ...p, address: e.target.value }))}
          />
        </div>
        <div className="ap-form-field ap-form-field--full">
          <label><Pencil size={16} /> Bio</label>
          <textarea
            rows={4}
            value={profileForm.bio}
            onChange={(e) => setProfileForm((p) => ({ ...p, bio: e.target.value }))}
          />
        </div>
      </div>
      <button className="ap-save-btn" onClick={handleProfileSave}>
        {saved ? <><Check size={16} /> Saved!</> : <><Check size={16} /> Save Changes</>}
      </button>
    </div>
  );

  const renderActivity = () => (
    <div className="ap-activity">
      <div className="ap-timeline">
        {studentTimeline.map((item, i) => {
          const Icon = activityIcons[item.type] || Clock;
          return (
            <motion.div
              key={item.id}
              className="ap-timeline__item"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
            >
              <div className="ap-timeline__icon">
                <Icon />
              </div>
              <div className="ap-timeline__content">
                <p>{item.message}</p>
                <span className="ap-timeline__date">{item.date}</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );

  const renderSecurity = () => (
    <div className="ap-security">
      <div className="ap-security-section">
        <h3><Lock size={18} /> Change Password</h3>
        <div className="ap-form-grid ap-form-grid--single">
          <div className="ap-form-field">
            <label>Current Password</label>
            <input
              type="password"
              value={passwordForm.current}
              onChange={(e) => setPasswordForm((p) => ({ ...p, current: e.target.value }))}
              placeholder="Enter current password"
            />
          </div>
          <div className="ap-form-field">
            <label>New Password</label>
            <input
              type="password"
              value={passwordForm.newPass}
              onChange={(e) => setPasswordForm((p) => ({ ...p, newPass: e.target.value }))}
              placeholder="Enter new password"
            />
          </div>
          <div className="ap-form-field">
            <label>Confirm Password</label>
            <input
              type="password"
              value={passwordForm.confirm}
              onChange={(e) => setPasswordForm((p) => ({ ...p, confirm: e.target.value }))}
              placeholder="Confirm new password"
            />
          </div>
        </div>
        <button className="ap-save-btn" onClick={handlePasswordSave}>
          <Check size={16} /> Update Password
        </button>
      </div>

      <div className="ap-security-section">
        <h3><Shield size={18} /> Two-Factor Authentication</h3>
        <div className="ap-2fa-row">
          <div>
            <p className="ap-2fa-label">Enable 2FA for additional account security</p>
            <p className="ap-2fa-desc">Adds an extra layer of protection to your account.</p>
          </div>
          <button
            className={`ap-toggle ${twoFactor ? 'ap-toggle--on' : ''}`}
            onClick={() => setTwoFactor((p) => !p)}
          >
            <span className="ap-toggle__thumb" />
          </button>
        </div>
      </div>

      <div className="ap-security-section">
        <h3><Clock size={18} /> Active Sessions</h3>
        <div className="ap-sessions">
          {sessions.map((session) => (
            <div key={session.id} className={`ap-session ${session.current ? 'ap-session--current' : ''}`}>
              <div className="ap-session__info">
                <strong>{session.device}</strong>
                <span>IP: {session.ip}</span>
                <span>Last active: {session.lastActive}</span>
              </div>
              {session.current ? (
                <Badge variant="emerald" size="sm">Current</Badge>
              ) : (
                <button className="ap-session__revoke">Revoke</button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'profile': return renderProfile();
      case 'activity': return renderActivity();
      case 'security': return renderSecurity();
      default: return null;
    }
  };

  return (
    <motion.div
      className="ap-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <PageHeader
        title="Admin Profile"
        subtitle="Manage your profile information, view activity, and configure security settings."
      />

      <div className="ap-banner">
        <div className="ap-banner__gradient" />
        <div className="ap-banner__content">
          <div className="ap-banner__avatar">
            {(user?.name || 'A').charAt(0).toUpperCase()}
          </div>
          <div className="ap-banner__info">
            <h2>{user?.name || 'Admin User'}</h2>
            <p>{user?.email || 'admin@edutrack.com'}</p>
            <Badge variant="violet" size="sm">Administrator</Badge>
          </div>
        </div>
      </div>

      <Tab tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="ap-content"
      >
        {renderContent()}
      </motion.div>
    </motion.div>
  );
}

export default AdminProfile;
