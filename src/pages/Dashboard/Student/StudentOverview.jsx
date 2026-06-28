import { motion } from 'framer-motion';
import {
  Users,
  BookOpen,
  CheckCircle,
  FileText,
  Shield,
  Clock,
  Calendar,
  Award,
  TrendingUp,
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

function StudentOverview() {
  const { user, assignments } = useAuth();
  const navigate = useNavigate();
  const displayName = user?.name || 'Student';

  const studentRecords = assignments.filter(
    (a) => a.email.toLowerCase() === user?.email?.toLowerCase() && a.status === 'Approved'
  );

  return (
    <motion.div
      className="ov-page"
      variants={container}
      initial="hidden"
      animate="show"
    >
      {/* 1. Profile card — full width */}
      <motion.section className="ov-panel" variants={fadeUp} style={{ padding: '1.5rem 2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div>
            <p className="ov-banner__date">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</p>
            <h2 style={{ margin: '0.25rem 0 0', fontSize: '1.35rem', fontWeight: 800, color: '#0F172A' }}>Welcome back, {displayName.split(' ')[0]}</h2>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: 'var(--radius)',
            background: 'linear-gradient(135deg, #0F172A, #1E293B)',
            color: 'white',
            fontSize: '1.5rem',
            fontWeight: '800',
            display: 'grid',
            placeItems: 'center',
            flexShrink: 0
          }}>{displayName.charAt(0).toUpperCase()}</div>
          <div style={{ flex: 1 }}>
            <h3 style={{ margin: 0, fontSize: '1.1rem' }}>{displayName}</h3>
            <p style={{ margin: '0.15rem 0 0.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{user?.email}</p>
            {studentRecords.length > 0 ? (
              <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)', flexWrap: 'wrap' }}>
                <span><strong style={{ color: '#0F172A' }}>Institution:</strong> {studentRecords[0].institution}</span>
                <span><strong style={{ color: '#0F172A' }}>Major:</strong> {studentRecords[0].department}</span>
                <span><strong style={{ color: '#0F172A' }}>Class:</strong> {studentRecords[0].className}</span>
                <span><strong style={{ color: '#0F172A' }}>Roll:</strong> {studentRecords[0].rollNumber}</span>
              </div>
            ) : (
              <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)', fontStyle: 'italic' }}>
                You have not been assigned to any institutions yet. Contact your administrator.
              </p>
            )}
          </div>
        </div>
      </motion.section>

      {/* 2. Stats row — 3 mini cards */}
      <div className="ov-stats ov-stats--three">
        <motion.div className="ov-stat" variants={fadeUp}>
          <div className="ov-stat__icon ov-stat__icon--violet"><BookOpen /></div>
          <div className="ov-stat__body">
            <p className="ov-stat__label">Active Institutions</p>
            <p className="ov-stat__value">{studentRecords.length}</p>
          </div>
          <div className="ov-stat__glow ov-stat__glow--violet" />
        </motion.div>
        <motion.div className="ov-stat" variants={fadeUp}>
          <div className="ov-stat__icon ov-stat__icon--blue"><Users /></div>
          <div className="ov-stat__body">
            <p className="ov-stat__label">Avg Attendance</p>
            <p className="ov-stat__value">92%</p>
          </div>
          <div className="ov-stat__glow ov-stat__glow--blue" />
        </motion.div>
        <motion.div className="ov-stat" variants={fadeUp}>
          <div className="ov-stat__icon ov-stat__icon--orange"><Award /></div>
          <div className="ov-stat__body">
            <p className="ov-stat__label">Current GPA</p>
            <p className="ov-stat__value">3.86</p>
          </div>
          <div className="ov-stat__glow ov-stat__glow--orange" />
        </motion.div>
      </div>

      {/* 3. Three-column grid — Exams, Assignments, Grades */}
      <div className="ov-grid ov-grid--three">
        <motion.section className="ov-panel" variants={fadeUp}>
          <div className="ov-panel__header">
            <div>
              <p className="ov-panel__eyebrow">Academic Calendar</p>
              <h3>Upcoming Exams</h3>
            </div>
          </div>
          <div className="ov-events">
            <div className="ov-event">
              <div className="ov-event__dot ov-event__dot--violet" />
              <div className="ov-event__body">
                <h4>Algorithms Midterm</h4>
                <p>Jul 18, 2026</p>
              </div>
              <span className="ov-event__tag ov-event__tag--violet">Exam</span>
            </div>
            <div className="ov-event">
              <div className="ov-event__dot ov-event__dot--blue" />
              <div className="ov-event__body">
                <h4>Database Practicals</h4>
                <p>Jul 25, 2026</p>
              </div>
              <span className="ov-event__tag ov-event__tag--blue">Lab</span>
            </div>
          </div>
        </motion.section>

        <motion.section className="ov-panel" variants={fadeUp}>
          <div className="ov-panel__header">
            <div>
              <p className="ov-panel__eyebrow">Pending Tasks</p>
              <h3>Assignments</h3>
            </div>
          </div>
          <div className="ov-announcements">
            <div className="ov-announcement">
              <div className="ov-announcement__icon">
                <Clock />
              </div>
              <div>
                <h4>React State Management</h4>
                <p>Due: Tomorrow, 11:59 PM</p>
              </div>
            </div>
            <div className="ov-announcement">
              <div className="ov-announcement__icon">
                <CheckCircle />
              </div>
              <div>
                <h4>Discrete Mathematics Theory</h4>
                <p style={{ color: '#10B981' }}>Completed & Synced</p>
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section className="ov-panel ov-panel--chart" variants={fadeUp}>
          <div className="ov-panel__header">
            <div>
              <p className="ov-panel__eyebrow">Performance</p>
              <h3>Grades & Results</h3>
            </div>
          </div>
          <svg className="ov-chart" viewBox="0 0 320 140" role="img" aria-label="Student performance chart">
            <path
              d="M10 98 C50 80, 80 50, 120 45 S190 32, 220 22 S280 18, 310 15"
              stroke="#0F172A"
              strokeWidth="4"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M10 98 C50 80, 80 50, 120 45 S190 32, 220 22 S280 18, 310 15 L310 140 L10 140 Z"
              fill="url(#ov-fill)"
            />
            <circle cx="10" cy="98" r="4" fill="#0F172A" />
            <circle cx="120" cy="45" r="4" fill="#0F172A" />
            <circle cx="220" cy="22" r="4" fill="#1E293B" />
            <circle cx="310" cy="15" r="4" fill="#1E293B" />
          </svg>
          <div className="ov-chart__legend">
            <span>🎓 Semester GPA: <strong>3.86 / 4.0</strong></span>
          </div>
        </motion.section>
      </div>
    </motion.div>
  );
}

export default StudentOverview;
