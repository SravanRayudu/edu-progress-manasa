import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Settings, Bell, Shield, Monitor, Database,
  Save, Check, Globe, Download, Upload, Trash2,
  Info, AlertTriangle, Clock, Mail, Smartphone,
  Lock, User, Key, List, Wifi, Sun, Moon,
  PanelLeftClose, Grid3X3, Image
} from 'lucide-react';
import PageHeader from '../../../components/dashboard/PageHeader';
import { settingsData } from '../../../data/enterpriseData';
import './EnterpriseSettings.css';

const fadeUp = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } },
};

const tabs = [
  { id: 'general', label: 'General', icon: Settings },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'appearance', label: 'Appearance', icon: Monitor },
  { id: 'data', label: 'Data', icon: Database },
];

const timezoneOptions = [
  { value: 'America/New_York', label: 'Eastern Time (ET)' },
  { value: 'America/Chicago', label: 'Central Time (CT)' },
  { value: 'America/Denver', label: 'Mountain Time (MT)' },
  { value: 'America/Los_Angeles', label: 'Pacific Time (PT)' },
  { value: 'Europe/London', label: 'GMT / London' },
  { value: 'Europe/Berlin', label: 'CET / Berlin' },
  { value: 'Asia/Kolkata', label: 'IST / India' },
  { value: 'Asia/Tokyo', label: 'JST / Tokyo' },
  { value: 'Australia/Sydney', label: 'AEST / Sydney' },
];

const languageOptions = [
  { value: 'English', label: 'English' },
  { value: 'Spanish', label: 'Spanish' },
  { value: 'French', label: 'French' },
  { value: 'German', label: 'German' },
  { value: 'Hindi', label: 'Hindi' },
  { value: 'Japanese', label: 'Japanese' },
  { value: 'Chinese', label: 'Chinese' },
  { value: 'Portuguese', label: 'Portuguese' },
];

const dateFormatOptions = [
  { value: 'MM/DD/YYYY', label: 'MM/DD/YYYY' },
  { value: 'DD/MM/YYYY', label: 'DD/MM/YYYY' },
  { value: 'YYYY-MM-DD', label: 'YYYY-MM-DD (ISO)' },
  { value: 'DD.MM.YYYY', label: 'DD.MM.YYYY' },
  { value: 'DD MMM YYYY', label: 'DD MMM YYYY' },
];

const currencyOptions = [
  { value: 'USD', label: 'USD ($)' },
  { value: 'EUR', label: 'EUR (€)' },
  { value: 'GBP', label: 'GBP (£)' },
  { value: 'INR', label: 'INR (₹)' },
  { value: 'JPY', label: 'JPY (¥)' },
];

const passwordPolicyOptions = [
  { value: 'weak', label: 'Weak - Minimum 6 characters' },
  { value: 'medium', label: 'Medium - 8+ chars, letters & numbers' },
  { value: 'strong', label: 'Strong - 10+ chars, mixed case, numbers & symbols' },
];

const dataRetentionOptions = [
  { value: '30', label: '30 days' },
  { value: '90', label: '90 days' },
  { value: '180', label: '6 months' },
  { value: '365', label: '1 year' },
  { value: '730', label: '2 years' },
  { value: 'unlimited', label: 'Unlimited' },
];

function EnterpriseSettings() {
  const [activeTab, setActiveTab] = useState('general');
  const [settings, setSettings] = useState({ ...settingsData });
  const [saved, setSaved] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  const updateSetting = (section, key, value) => {
    setSettings(prev => ({
      ...prev,
      [section]: { ...prev[section], [key]: value }
    }));
    setHasChanges(true);
    setSaved(false);
  };

  const toggleSetting = (section, key) => {
    updateSetting(section, key, !settings[section][key]);
  };

  const handleSave = () => {
    setSaved(true);
    setHasChanges(false);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleExportData = () => {
    const dataStr = JSON.stringify(settings, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'edutrack-settings.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportData = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const imported = JSON.parse(ev.target.result);
          setSettings(prev => ({ ...prev, ...imported }));
          setHasChanges(true);
        } catch {
          alert('Invalid JSON file');
        }
      };
      reader.readAsText(file);
    };
    input.click();
  };

  const handleClearCache = () => {
    alert('Cache cleared successfully!');
  };

  return (
    <motion.div
      className="enterprise-settings"
      initial="hidden"
      animate="show"
      variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } }}
    >
      <motion.div variants={fadeUp}>
        <PageHeader
          title="Enterprise Settings"
          subtitle="Configure platform-wide settings for your enterprise deployment."
          action={
            <div className="enterprise-settings__header-actions">
              {hasChanges && (
                <motion.span
                  className="enterprise-settings__unsaved"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <Info size={14} /> Unsaved changes
                </motion.span>
              )}
              <button
                type="button"
                className={`enterprise-settings__save-btn ${saved ? 'enterprise-settings__save-btn--saved' : ''}`}
                onClick={handleSave}
                disabled={!hasChanges && !saved}
              >
                {saved ? <><Check size={16} /> Saved!</> : <><Save size={16} /> Save Changes</>}
              </button>
            </div>
          }
        />
      </motion.div>

      <motion.div className="enterprise-settings__tabs" variants={fadeUp}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`enterprise-settings__tab ${activeTab === tab.id ? 'enterprise-settings__tab--active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <tab.icon />
            <span>{tab.label}</span>
            {activeTab === tab.id && (
              <motion.div
                className="enterprise-settings__tab-indicator"
                layoutId="enterprise-settings-tab"
                transition={{ type: 'spring', stiffness: 350, damping: 30 }}
              />
            )}
          </button>
        ))}
      </motion.div>

      <motion.div className="enterprise-settings__content" variants={fadeUp}>
        <AnimatePresence mode="wait">
          {activeTab === 'general' && (
            <motion.div
              key="general"
              className="enterprise-settings__panel"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <div className="enterprise-settings__section">
                <div className="enterprise-settings__section-header">
                  <Globe size={18} />
                  <h3>General Settings</h3>
                </div>
                <div className="enterprise-settings__section-body">
                  <div className="enterprise-settings__field">
                    <label>Platform Name</label>
                    <input
                      type="text"
                      className="enterprise-settings__input"
                      value={settings.general.platformName}
                      onChange={(e) => updateSetting('general', 'platformName', e.target.value)}
                    />
                  </div>
                  <div className="enterprise-settings__field">
                    <label>Support Email</label>
                    <input
                      type="email"
                      className="enterprise-settings__input"
                      value={settings.general.supportEmail}
                      onChange={(e) => updateSetting('general', 'supportEmail', e.target.value)}
                    />
                  </div>
                  <div className="enterprise-settings__field">
                    <label>Timezone</label>
                    <div className="enterprise-settings__select-wrapper">
                      <Clock size={16} />
                      <select
                        className="enterprise-settings__select"
                        value={settings.general.timezone}
                        onChange={(e) => updateSetting('general', 'timezone', e.target.value)}
                      >
                        {timezoneOptions.map(opt => (
                          <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="enterprise-settings__field">
                    <label>Language</label>
                    <div className="enterprise-settings__select-wrapper">
                      <Globe size={16} />
                      <select
                        className="enterprise-settings__select"
                        value={settings.general.language}
                        onChange={(e) => updateSetting('general', 'language', e.target.value)}
                      >
                        {languageOptions.map(opt => (
                          <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="enterprise-settings__field-row">
                    <div className="enterprise-settings__field">
                      <label>Date Format</label>
                      <div className="enterprise-settings__select-wrapper">
                        <Clock size={16} />
                        <select
                          className="enterprise-settings__select"
                          value={settings.general.dateFormat}
                          onChange={(e) => updateSetting('general', 'dateFormat', e.target.value)}
                        >
                          {dateFormatOptions.map(opt => (
                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="enterprise-settings__field">
                      <label>Currency</label>
                      <div className="enterprise-settings__select-wrapper">
                        <FiDollarIcon />
                        <select
                          className="enterprise-settings__select"
                          value={settings.general.currency || 'USD'}
                          onChange={(e) => updateSetting('general', 'currency', e.target.value)}
                        >
                          {currencyOptions.map(opt => (
                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'notifications' && (
            <motion.div
              key="notifications"
              className="enterprise-settings__panel"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <div className="enterprise-settings__section">
                <div className="enterprise-settings__section-header">
                  <Bell size={18} />
                  <h3>Notification Preferences</h3>
                </div>
                <div className="enterprise-settings__section-body">
                  <div className="enterprise-settings__toggle-group">
                    <div className="enterprise-settings__toggle-info">
                      <Mail size={16} />
                      <div>
                        <h4>Email Notifications</h4>
                        <p>Receive important updates and alerts via email</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      className={`enterprise-settings__toggle ${settings.notifications.emailNotifications ? 'enterprise-settings__toggle--on' : ''}`}
                      onClick={() => toggleSetting('notifications', 'emailNotifications')}
                      aria-label="Toggle email notifications"
                    >
                      <span className="enterprise-settings__toggle-thumb" />
                    </button>
                  </div>
                  <div className="enterprise-settings__toggle-group">
                    <div className="enterprise-settings__toggle-info">
                      <Smartphone size={16} />
                      <div>
                        <h4>Push Notifications</h4>
                        <p>Get real-time push notifications in your browser</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      className={`enterprise-settings__toggle ${settings.notifications.pushNotifications ? 'enterprise-settings__toggle--on' : ''}`}
                      onClick={() => toggleSetting('notifications', 'pushNotifications')}
                      aria-label="Toggle push notifications"
                    >
                      <span className="enterprise-settings__toggle-thumb" />
                    </button>
                  </div>
                  <div className="enterprise-settings__toggle-group">
                    <div className="enterprise-settings__toggle-info">
                      <Smartphone size={16} />
                      <div>
                        <h4>SMS Notifications</h4>
                        <p>Receive critical alerts via text message</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      className={`enterprise-settings__toggle ${settings.notifications.smsNotifications ? 'enterprise-settings__toggle--on' : ''}`}
                      onClick={() => toggleSetting('notifications', 'smsNotifications')}
                      aria-label="Toggle SMS notifications"
                    >
                      <span className="enterprise-settings__toggle-thumb" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="enterprise-settings__section">
                <div className="enterprise-settings__section-header">
                  <Bell size={18} />
                  <h3>Alert Types</h3>
                </div>
                <div className="enterprise-settings__section-body">
                  <div className="enterprise-settings__toggle-group">
                    <div className="enterprise-settings__toggle-info">
                      <Database size={16} />
                      <div>
                        <h4>Weekly Digest</h4>
                        <p>Receive a weekly summary of platform activity</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      className={`enterprise-settings__toggle ${settings.notifications.weeklyDigest ? 'enterprise-settings__toggle--on' : ''}`}
                      onClick={() => toggleSetting('notifications', 'weeklyDigest')}
                      aria-label="Toggle weekly digest"
                    >
                      <span className="enterprise-settings__toggle-thumb" />
                    </button>
                  </div>
                  <div className="enterprise-settings__toggle-group">
                    <div className="enterprise-settings__toggle-info">
                      <AlertTriangle size={16} />
                      <div>
                        <h4>Exam Alerts</h4>
                        <p>Notifications for upcoming exams and schedule changes</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      className={`enterprise-settings__toggle ${settings.notifications.examAlerts ? 'enterprise-settings__toggle--on' : ''}`}
                      onClick={() => toggleSetting('notifications', 'examAlerts')}
                      aria-label="Toggle exam alerts"
                    >
                      <span className="enterprise-settings__toggle-thumb" />
                    </button>
                  </div>
                  <div className="enterprise-settings__toggle-group">
                    <div className="enterprise-settings__toggle-info">
                      <Clock size={16} />
                      <div>
                        <h4>Assignment Reminders</h4>
                        <p>Reminders for upcoming assignment deadlines</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      className={`enterprise-settings__toggle ${settings.notifications.assignmentReminders ? 'enterprise-settings__toggle--on' : ''}`}
                      onClick={() => toggleSetting('notifications', 'assignmentReminders')}
                      aria-label="Toggle assignment reminders"
                    >
                      <span className="enterprise-settings__toggle-thumb" />
                    </button>
                  </div>
                  <div className="enterprise-settings__toggle-group">
                    <div className="enterprise-settings__toggle-info">
                      <User size={16} />
                      <div>
                        <h4>Attendance Alerts</h4>
                        <p>Notifications for attendance updates and anomalies</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      className={`enterprise-settings__toggle ${settings.notifications.attendanceAlerts ? 'enterprise-settings__toggle--on' : ''}`}
                      onClick={() => toggleSetting('notifications', 'attendanceAlerts')}
                      aria-label="Toggle attendance alerts"
                    >
                      <span className="enterprise-settings__toggle-thumb" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'security' && (
            <motion.div
              key="security"
              className="enterprise-settings__panel"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <div className="enterprise-settings__section">
                <div className="enterprise-settings__section-header">
                  <Shield size={18} />
                  <h3>Authentication & Access</h3>
                </div>
                <div className="enterprise-settings__section-body">
                  <div className="enterprise-settings__toggle-group">
                    <div className="enterprise-settings__toggle-info">
                      <Key size={16} />
                      <div>
                        <h4>Two-Factor Authentication</h4>
                        <p>Require 2FA for all admin and teacher accounts</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      className={`enterprise-settings__toggle ${settings.security.twoFactorAuth ? 'enterprise-settings__toggle--on' : ''}`}
                      onClick={() => toggleSetting('security', 'twoFactorAuth')}
                      aria-label="Toggle two-factor authentication"
                    >
                      <span className="enterprise-settings__toggle-thumb" />
                    </button>
                  </div>
                  <div className="enterprise-settings__toggle-group">
                    <div className="enterprise-settings__toggle-info">
                      <Wifi size={16} />
                      <div>
                        <h4>IP Whitelist</h4>
                        <p>Only allow access from approved IP addresses</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      className={`enterprise-settings__toggle ${settings.security.ipWhitelist ? 'enterprise-settings__toggle--on' : ''}`}
                      onClick={() => toggleSetting('security', 'ipWhitelist')}
                      aria-label="Toggle IP whitelist"
                    >
                      <span className="enterprise-settings__toggle-thumb" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="enterprise-settings__section">
                <div className="enterprise-settings__section-header">
                  <Lock size={18} />
                  <h3>Session & Password Policy</h3>
                </div>
                <div className="enterprise-settings__section-body">
                  <div className="enterprise-settings__field-row">
                    <div className="enterprise-settings__field">
                      <label>Session Timeout (minutes)</label>
                      <input
                        type="number"
                        className="enterprise-settings__input"
                        value={settings.security.sessionTimeout}
                        onChange={(e) => updateSetting('security', 'sessionTimeout', parseInt(e.target.value) || 0)}
                        min={5}
                        max={480}
                      />
                    </div>
                    <div className="enterprise-settings__field">
                      <label>Max Login Attempts</label>
                      <input
                        type="number"
                        className="enterprise-settings__input"
                        value={settings.security.loginAttempts}
                        onChange={(e) => updateSetting('security', 'loginAttempts', parseInt(e.target.value) || 0)}
                        min={3}
                        max={10}
                      />
                    </div>
                  </div>
                  <div className="enterprise-settings__field">
                    <label>Password Policy</label>
                    <div className="enterprise-settings__select-wrapper">
                      <Shield size={16} />
                      <select
                        className="enterprise-settings__select"
                        value={settings.security.passwordPolicy}
                        onChange={(e) => updateSetting('security', 'passwordPolicy', e.target.value)}
                      >
                        {passwordPolicyOptions.map(opt => (
                          <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'appearance' && (
            <motion.div
              key="appearance"
              className="enterprise-settings__panel"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <div className="enterprise-settings__section">
                <div className="enterprise-settings__section-header">
                  <Monitor size={18} />
                  <h3>Theme & Display</h3>
                </div>
                <div className="enterprise-settings__section-body">
                  <div className="enterprise-settings__field">
                    <label>Theme</label>
                    <div className="enterprise-settings__theme-selector">
                      {[
                        { value: 'light', label: 'Light', icon: Sun },
                        { value: 'dark', label: 'Dark', icon: Moon },
                        { value: 'system', label: 'System', icon: Monitor },
                      ].map(theme => (
                        <button
                          key={theme.value}
                          className={`enterprise-settings__theme-option ${settings.appearance.theme === theme.value ? 'enterprise-settings__theme-option--active' : ''}`}
                          onClick={() => updateSetting('appearance', 'theme', theme.value)}
                        >
                          <theme.icon />
                          <span>{theme.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="enterprise-settings__toggle-group">
                    <div className="enterprise-settings__toggle-info">
                      <PanelLeftClose size={16} />
                      <div>
                        <h4>Sidebar Collapsed</h4>
                        <p>Start with sidebar in collapsed state</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      className={`enterprise-settings__toggle ${settings.appearance.sidebarCollapsed ? 'enterprise-settings__toggle--on' : ''}`}
                      onClick={() => toggleSetting('appearance', 'sidebarCollapsed')}
                      aria-label="Toggle sidebar collapsed"
                    >
                      <span className="enterprise-settings__toggle-thumb" />
                    </button>
                  </div>

                  <div className="enterprise-settings__toggle-group">
                    <div className="enterprise-settings__toggle-info">
                      <Grid3X3 size={16} />
                      <div>
                        <h4>Compact Mode</h4>
                        <p>Reduce spacing and padding throughout the interface</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      className={`enterprise-settings__toggle ${settings.appearance.compactMode ? 'enterprise-settings__toggle--on' : ''}`}
                      onClick={() => toggleSetting('appearance', 'compactMode')}
                      aria-label="Toggle compact mode"
                    >
                      <span className="enterprise-settings__toggle-thumb" />
                    </button>
                  </div>

                  <div className="enterprise-settings__toggle-group">
                    <div className="enterprise-settings__toggle-info">
                      <Image size={16} />
                      <div>
                        <h4>Show Avatars</h4>
                        <p>Display user avatars throughout the platform</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      className={`enterprise-settings__toggle ${settings.appearance.showAvatars ? 'enterprise-settings__toggle--on' : ''}`}
                      onClick={() => toggleSetting('appearance', 'showAvatars')}
                      aria-label="Toggle show avatars"
                    >
                      <span className="enterprise-settings__toggle-thumb" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'data' && (
            <motion.div
              key="data"
              className="enterprise-settings__panel"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <div className="enterprise-settings__section">
                <div className="enterprise-settings__section-header">
                  <Database size={18} />
                  <h3>Data Management</h3>
                </div>
                <div className="enterprise-settings__section-body">
                  <div className="enterprise-settings__field">
                    <label>Data Retention Period</label>
                    <div className="enterprise-settings__select-wrapper">
                      <Clock size={16} />
                      <select
                        className="enterprise-settings__select"
                        value={settings.data?.retention || '365'}
                        onChange={(e) => updateSetting('data', 'retention', e.target.value)}
                      >
                        {dataRetentionOptions.map(opt => (
                          <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="enterprise-settings__data-actions">
                    <div className="enterprise-settings__data-card" onClick={handleExportData}>
                      <div className="enterprise-settings__data-card-icon enterprise-settings__data-card-icon--blue">
                        <Download size={18} />
                      </div>
                      <div className="enterprise-settings__data-card-info">
                        <h4>Export Data</h4>
                        <p>Download all settings and configuration as JSON</p>
                      </div>
                    </div>
                    <div className="enterprise-settings__data-card" onClick={handleImportData}>
                      <div className="enterprise-settings__data-card-icon enterprise-settings__data-card-icon--emerald">
                        <Upload size={18} />
                      </div>
                      <div className="enterprise-settings__data-card-info">
                        <h4>Import Data</h4>
                        <p>Import settings from a previously exported JSON file</p>
                      </div>
                    </div>
                    <div className="enterprise-settings__data-card enterprise-settings__data-card--danger" onClick={handleClearCache}>
                      <div className="enterprise-settings__data-card-icon enterprise-settings__data-card-icon--orange">
                        <Trash2 size={18} />
                      </div>
                      <div className="enterprise-settings__data-card-info">
                        <h4>Clear Cache</h4>
                        <p>Clear all cached data and temporary files</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="enterprise-settings__section">
                <div className="enterprise-settings__section-header">
                  <Info size={18} />
                  <h3>Storage Information</h3>
                </div>
                <div className="enterprise-settings__section-body">
                  <div className="enterprise-settings__storage-bar">
                    <div className="enterprise-settings__storage-label">
                      <span>Cache Usage</span>
                      <span>2.4 GB / 10 GB</span>
                    </div>
                    <div className="enterprise-settings__storage-track">
                      <motion.div
                        className="enterprise-settings__storage-fill"
                        initial={{ width: 0 }}
                        animate={{ width: '24%' }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                      />
                    </div>
                  </div>
                  <div className="enterprise-settings__storage-bar">
                    <div className="enterprise-settings__storage-label">
                      <span>Database</span>
                      <span>15.8 GB / 50 GB</span>
                    </div>
                    <div className="enterprise-settings__storage-track">
                      <motion.div
                        className="enterprise-settings__storage-fill enterprise-settings__storage-fill--blue"
                        initial={{ width: 0 }}
                        animate={{ width: '31.6%' }}
                        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

function FiDollarIcon() {
  return <span style={{ fontSize: '1rem', lineHeight: 1 }}>$</span>;
}

export default EnterpriseSettings;
