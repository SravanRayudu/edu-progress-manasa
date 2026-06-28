import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Send,
  Inbox,
  Mail,
  FileText,
  Plus,
  Clock,
  ChevronLeft,
} from 'lucide-react';
import PageHeader from '../../../components/dashboard/PageHeader';
import Tab from '../../../components/ui/enterprise/Tab';
import Badge from '../../../components/ui/enterprise/Badge';
import Modal from '../../../components/ui/enterprise/Modal';
import EmptyState from '../../../components/ui/enterprise/EmptyState';
import { messages as initialMessages } from '../../../data/enterpriseData';
import { useAuth } from '../../../context/AuthContext';
import './MessagesPage.css';

const tabs = [
  { id: 'inbox', label: 'Inbox', icon: Inbox },
  { id: 'sent', label: 'Sent', icon: Send },
  { id: 'unread', label: 'Unread', icon: Mail },
];

function MessagesPage() {
  const { user } = useAuth();
  const [messages, setMessages] = useState(initialMessages);
  const [activeTab, setActiveTab] = useState('inbox');
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [showCompose, setShowCompose] = useState(false);
  const [composeData, setComposeData] = useState({ to: '', subject: '', body: '' });

  const currentUser = user?.email || 'student@edutrack.com';

  const unreadCount = messages.filter((m) => !m.read && m.to === currentUser).length;

  const filtered = useMemo(() => {
    switch (activeTab) {
      case 'inbox':
        return messages.filter((m) => m.to === currentUser || m.to === 'all');
      case 'sent':
        return messages.filter((m) => m.from === currentUser);
      case 'unread':
        return messages.filter((m) => !m.read && (m.to === currentUser || m.to === 'all'));
      default:
        return messages;
    }
  }, [messages, activeTab, currentUser]);

  const openMessage = (msg) => {
    setSelectedMessage(msg);
    if (!msg.read) {
      setMessages((prev) =>
        prev.map((m) => (m.id === msg.id ? { ...m, read: true } : m))
      );
    }
  };

  const handleSend = () => {
    if (!composeData.to.trim() || !composeData.subject.trim()) return;
    const msg = {
      id: `msg-${Date.now()}`,
      from: currentUser,
      to: composeData.to,
      subject: composeData.subject,
      body: composeData.body,
      date: new Date().toISOString().replace('T', ' ').slice(0, 16),
      read: true,
      category: 'student',
    };
    setMessages((prev) => [msg, ...prev]);
    setComposeData({ to: '', subject: '', body: '' });
    setShowCompose(false);
  };

  const getInitials = (name) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const categoryColors = {
    teacher: 'violet',
    admin: 'blue',
    student: 'emerald',
    system: 'orange',
  };

  return (
    <motion.div
      className="mp-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <PageHeader
        title="Messages"
        subtitle="Manage your inbox, sent messages, and compose new messages."
        action={
          <div className="mp-header-actions">
            <Badge variant="violet" size="md">{unreadCount} Unread</Badge>
            <button className="mp-compose-btn" onClick={() => setShowCompose(true)}>
              <Plus size={16} /> Compose
            </button>
          </div>
        }
      />

      <div className="mp-layout">
        <div className="mp-sidebar-panel">
          <Tab tabs={tabs} activeTab={activeTab} onChange={(id) => { setActiveTab(id); setSelectedMessage(null); }} />

          <div className="mp-message-list">
            {filtered.length === 0 ? (
              <EmptyState
                icon={Mail}
                title="No messages"
                description="Your message box is empty."
              />
            ) : (
              filtered.map((msg, i) => (
                <motion.div
                  key={msg.id}
                  className={`mp-msg-item ${selectedMessage?.id === msg.id ? 'mp-msg-item--selected' : ''} ${!msg.read ? 'mp-msg-item--unread' : ''}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                  onClick={() => openMessage(msg)}
                  whileHover={{ x: 3 }}
                >
                  <div className="mp-msg-item__avatar" style={{ background: !msg.read ? 'var(--primary)' : '#e2e8f0', color: !msg.read ? 'white' : 'var(--text-secondary)' }}>
                    {getInitials(msg.from)}
                  </div>
                  <div className="mp-msg-item__content">
                    <div className="mp-msg-item__top">
                      <h4>{msg.from === currentUser ? `To: ${msg.to}` : msg.from}</h4>
                      {!msg.read && <span className="mp-msg-item__unread" />}
                    </div>
                    <p className="mp-msg-item__subject">{msg.subject}</p>
                    <p className="mp-msg-item__preview">
                      {msg.body.slice(0, 60)}{msg.body.length > 60 ? '...' : ''}
                    </p>
                    <div className="mp-msg-item__footer">
                      <span><Clock size={12} /> {msg.date}</span>
                      <Badge variant={categoryColors[msg.category] || 'neutral'} size="sm">
                        {msg.category}
                      </Badge>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>

        <div className="mp-detail-panel">
          <AnimatePresence mode="wait">
            {selectedMessage ? (
              <motion.div
                key={selectedMessage.id}
                className="mp-detail"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                <div className="mp-detail__header">
                  <button className="mp-detail__back" onClick={() => setSelectedMessage(null)}>
                    <ChevronLeft size={16} /> Back
                  </button>
                  <h2>{selectedMessage.subject}</h2>
                </div>
                <div className="mp-detail__meta">
                  <div className="mp-detail__sender">
                    <div className="mp-detail__avatar">
                      {getInitials(selectedMessage.from)}
                    </div>
                    <div>
                      <strong>{selectedMessage.from}</strong>
                      <span>To: {selectedMessage.to}</span>
                    </div>
                  </div>
                  <span className="mp-detail__date">{selectedMessage.date}</span>
                </div>
                <div className="mp-detail__body">
                  <p>{selectedMessage.body}</p>
                </div>
                <div className="mp-detail__actions">
                  <button className="mp-detail__action-btn" onClick={() => {
                    setComposeData({ to: selectedMessage.from, subject: `Re: ${selectedMessage.subject}`, body: '' });
                    setShowCompose(true);
                  }}>
                    <Mail size={16} /> Reply
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                className="mp-detail-empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <EmptyState
                  icon={FileText}
                  title="Select a message"
                  description="Choose a message from the list to view its details."
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <Modal
        isOpen={showCompose}
        onClose={() => setShowCompose(false)}
        title="Compose Message"
        size="md"
        footer={
          <div className="mp-modal-footer">
            <button className="mp-modal-cancel" onClick={() => setShowCompose(false)}>Cancel</button>
            <button
              className="mp-modal-send"
              onClick={handleSend}
              disabled={!composeData.to.trim() || !composeData.subject.trim()}
            >
              <Send size={16} /> Send
            </button>
          </div>
        }
      >
        <div className="mp-compose-form">
          <div className="mp-compose-form__field">
            <label>To</label>
            <input
              type="text"
              value={composeData.to}
              onChange={(e) => setComposeData((p) => ({ ...p, to: e.target.value }))}
              placeholder="Recipient email"
            />
          </div>
          <div className="mp-compose-form__field">
            <label>Subject</label>
            <input
              type="text"
              value={composeData.subject}
              onChange={(e) => setComposeData((p) => ({ ...p, subject: e.target.value }))}
              placeholder="Message subject"
            />
          </div>
          <div className="mp-compose-form__field">
            <label>Body</label>
            <textarea
              rows={8}
              value={composeData.body}
              onChange={(e) => setComposeData((p) => ({ ...p, body: e.target.value }))}
              placeholder="Write your message here..."
            />
          </div>
        </div>
      </Modal>
    </motion.div>
  );
}

export default MessagesPage;
