import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Activity,
  Award,
  FileText,
  Bell,
  User,
  Users,
  ArrowLeft,
  CheckCircle,
} from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';
import './InstitutionDashboard.css';

const fadeUp = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
};

function InstitutionDashboard() {
  const { instId } = useParams();
  const navigate = useNavigate();
  const { user, assignments } = useAuth();
  const [activeTab, setActiveTab] = useState('Overview');

  const institutionName = decodeURIComponent(instId);

  const record = assignments.find(
    (a) =>
      a.email.toLowerCase() === user?.email?.toLowerCase() &&
      a.institution.toLowerCase() === institutionName.toLowerCase() &&
      a.status === 'Approved'
  );

  if (!record) {
    return (
      <div className="inst-dashboard-error">
        <h3>Enrollment Record Not Found</h3>
        <p>You do not have access to this institution dashboard, or your access has been deactivated.</p>
        <button type="button" className="back-btn" onClick={() => navigate('/dashboard/student/institutions')}>
          <ArrowLeft size={16} /> Back to Institutions
        </button>
      </div>
    );
  }

  const tabs = [
    { name: 'Overview', icon: Activity },
    { name: 'Subjects', icon: BookOpen },
    { name: 'Attendance', icon: CheckCircle },
    { name: 'Results', icon: Award },
    { name: 'Assignments', icon: FileText },
    { name: 'Notices', icon: Bell },
    { name: 'Teachers', icon: User },
    { name: 'Classmates', icon: Users },
  ];

  return (
    <motion.div
      className="inst-dashboard"
      initial="hidden"
      animate="show"
      variants={{
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.05 } },
      }}
    >
      <motion.div className="inst-dashboard__header" variants={fadeUp}>
        <button
          type="button"
          className="back-btn"
          onClick={() => navigate('/dashboard/student/institutions')}
        >
          <ArrowLeft size={16} /> Back
        </button>
        <div className="inst-info">
          <h1>{record.institution}</h1>
          <p>{record.school} • {record.department} ({record.className})</p>
        </div>
      </motion.div>

      <motion.div className="inst-tabs-scroll" variants={fadeUp}>
        <div className="inst-tabs" role="tablist">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.name;
            return (
              <button
                key={tab.name}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`inst-tab ${isActive ? 'inst-tab--active' : ''}`}
                onClick={() => setActiveTab(tab.name)}
              >
                <Icon size={16} /> {tab.name}
              </button>
            );
          })}
        </div>
      </motion.div>

      <motion.div className="inst-content-pane" variants={fadeUp}>
        {activeTab === 'Overview' && (
          <div className="inst-overview-grid">
            <div className="inst-overview-left">
              <div className="overview-welcome-card">
                <h2>Welcome to your campus center!</h2>
                <p>Monitor your academic calendar, view classmates, track deliverables, and stay up to date with faculty announcements.</p>
              </div>
              <div className="overview-summary-row">
                <div className="summary-metric">
                  <span>Current Semester</span>
                  <strong>Semester 3</strong>
                </div>
                <div className="summary-metric">
                  <span>Section Group</span>
                  <strong>Section {record.section}</strong>
                </div>
                <div className="summary-metric">
                  <span>Your Roll Number</span>
                  <strong>{record.rollNumber}</strong>
                </div>
              </div>
            </div>
            <div className="overview-notices-mini">
              <h3>Latest Notices</h3>
              <div className="notice-item">
                <span className="notice-date">Today</span>
                <h4>Midterm Scheduling Release</h4>
                <p>The academic schedules for all department midterms have been uploaded.</p>
              </div>
              <div className="notice-item">
                <span className="notice-date">2 days ago</span>
                <h4>Symposium Sign-up</h4>
                <p>Register for the upcoming technology and computing research symposium.</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Subjects' && (
          <div className="subjects-list">
            <div className="subject-item-card">
              <div className="subject-icon"><BookOpen size={20} /></div>
              <div className="subject-body">
                <h4>Design and Analysis of Algorithms</h4>
                <p>Instructor: Dr. Alan Turing • Code: CS-301</p>
              </div>
            </div>
            <div className="subject-item-card">
              <div className="subject-icon"><BookOpen size={20} /></div>
              <div className="subject-body">
                <h4>Database Management Systems</h4>
                <p>Instructor: Dr. Grace Hopper • Code: CS-302</p>
              </div>
            </div>
            <div className="subject-item-card">
              <div className="subject-icon"><BookOpen size={20} /></div>
              <div className="subject-body">
                <h4>Advanced Software Engineering</h4>
                <p>Instructor: Prof. Barbara Liskov • Code: CS-303</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Attendance' && (
          <div className="attendance-view">
            <div className="attendance-summary-banner">
              <div>
                <span>Overall Term Attendance</span>
                <h2>94.2%</h2>
              </div>
              <span className="status-pill status-pill--approved">Good Standing</span>
            </div>
            <table className="inst-table">
              <thead>
                <tr>
                  <th>Course Code</th>
                  <th>Course Name</th>
                  <th>Present / Total</th>
                  <th>Percentage</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>CS-301</td>
                  <td>Design and Analysis of Algorithms</td>
                  <td>28 / 30</td>
                  <td>93.3%</td>
                </tr>
                <tr>
                  <td>CS-302</td>
                  <td>Database Management Systems</td>
                  <td>29 / 30</td>
                  <td>96.6%</td>
                </tr>
                <tr>
                  <td>CS-303</td>
                  <td>Advanced Software Engineering</td>
                  <td>27 / 30</td>
                  <td>90.0%</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'Results' && (
          <div className="results-view">
            <div className="attendance-summary-banner" style={{ background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)', color: 'white' }}>
              <div>
                <span style={{ color: 'rgba(255,255,255,0.7)' }}>Active Semester GPA</span>
                <h2>3.86</h2>
              </div>
              <span style={{ padding: '0.25rem 0.75rem', borderRadius: 'var(--radius-full)', background: 'rgba(245,158,11,0.2)', fontWeight: '700', color: '#F59E0B' }}>Grade A</span>
            </div>
            <table className="inst-table">
              <thead>
                <tr>
                  <th>Course Code</th>
                  <th>Course Name</th>
                  <th>Grade Points</th>
                  <th>Letter Grade</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>CS-301</td>
                  <td>Design and Analysis of Algorithms</td>
                  <td>4.0</td>
                  <td>A+</td>
                </tr>
                <tr>
                  <td>CS-302</td>
                  <td>Database Management Systems</td>
                  <td>3.7</td>
                  <td>A-</td>
                </tr>
                <tr>
                  <td>CS-303</td>
                  <td>Advanced Software Engineering</td>
                  <td>4.0</td>
                  <td>A+</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'Assignments' && (
          <div className="assignments-view">
            <div className="assignment-card-item">
              <div className="assignment-status status-pill status-pill--pending">Pending Submission</div>
              <h4>Algorithms Assignment 3: Dynamic Programming</h4>
              <p>Solve knapsack and grid traveler optimization problems. Upload PDF.</p>
              <span>Due: Tomorrow at 11:59 PM</span>
            </div>
            <div className="assignment-card-item">
              <div className="assignment-status status-pill status-pill--approved">Graded (A+)</div>
              <h4>DBMS Assignment 2: SQL Normalization</h4>
              <p>Deconstruct relation schema up to BCNF and write SQL queries.</p>
              <span>Score: 100/100</span>
            </div>
          </div>
        )}

        {activeTab === 'Notices' && (
          <div className="notices-view">
            <div className="notice-card">
              <div className="notice-card__header">
                <h4>System Sync & Upgrades</h4>
                <span>June 24, 2026</span>
              </div>
              <p>The course registration modules are currently undergoing sync upgrades. Please verify all assigned courses before end of week.</p>
            </div>
          </div>
        )}

        {activeTab === 'Teachers' && (
          <div className="teachers-grid">
            <div className="teacher-item">
              <div className="teacher-avatar">AT</div>
              <div>
                <h4>Dr. Alan Turing</h4>
                <p>Professor of Computing Science</p>
                <small>alan.turing@school.edu</small>
              </div>
            </div>
            <div className="teacher-item">
              <div className="teacher-avatar">GH</div>
              <div>
                <h4>Dr. Grace Hopper</h4>
                <p>Lead Database Researcher</p>
                <small>grace.hopper@school.edu</small>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Classmates' && (
          <div className="classmates-list">
            <div className="classmate-card">
              <div className="classmate-avatar">AK</div>
              <div>
                <h4>Aisha Khan</h4>
                <p>Roll: CS-201</p>
              </div>
            </div>
            <div className="classmate-card">
              <div className="classmate-avatar">JD</div>
              <div>
                <h4>John Doe</h4>
                <p>Roll: RB-09</p>
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

export default InstitutionDashboard;
