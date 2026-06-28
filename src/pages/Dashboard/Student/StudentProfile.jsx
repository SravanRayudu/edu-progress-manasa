import { motion } from 'framer-motion';
import { User, Mail, Phone, Layers, Shield, Tag } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';
import './StudentProfile.css';

const fadeUp = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
};

function StudentProfile() {
  const { user, assignments } = useAuth();
  const displayName = user?.name || 'Student';

  const studentRecords = assignments.filter(
    (a) => a.email.toLowerCase() === user?.email?.toLowerCase() && a.status === 'Approved'
  );

  return (
    <motion.div
      className="student-profile-page"
      initial="hidden"
      animate="show"
      variants={{
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.05 } },
      }}
    >
      <motion.div className="profile-banner-card" variants={fadeUp}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
          <div className="profile-large-avatar">
            {displayName.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1>{displayName}</h1>
            <p className="profile-email-label"><Mail size={14} /> {user?.email}</p>
            <span className="profile-role-badge">Student Member</span>
          </div>
        </div>
      </motion.div>

      <div className="profile-grid">
        <motion.div className="ov-panel" variants={fadeUp}>
          <div className="ov-panel__header">
            <h3>Personal Information</h3>
          </div>
          <div className="profile-field-list">
            <div className="profile-field-item">
              <User className="field-icon" size={18} />
              <div>
                <span>Full Name</span>
                <strong>{displayName}</strong>
              </div>
            </div>
            <div className="profile-field-item">
              <Mail className="field-icon" size={18} />
              <div>
                <span>Registered Email</span>
                <strong>{user?.email}</strong>
              </div>
            </div>
            <div className="profile-field-item">
              <Phone className="field-icon" size={18} />
              <div>
                <span>Phone Number</span>
                <strong>+1 (555) 019-2834</strong>
              </div>
            </div>
            <div className="profile-field-item">
              <Shield className="field-icon" size={18} />
              <div>
                <span>Account Status</span>
                <strong style={{ color: '#10B981' }}>Active Access Verified</strong>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div className="ov-panel" variants={fadeUp}>
          <div className="ov-panel__header">
            <h3>Campus Credentials</h3>
          </div>
          {studentRecords.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {studentRecords.map((record, index) => (
                <div key={index} className="campus-cred-card">
                  <div className="campus-cred-header">
                    <Layers size={16} /> <strong>{record.institution}</strong>
                  </div>
                  <div className="campus-cred-details">
                    <div>
                      <span>School</span>
                      <strong>{record.school}</strong>
                    </div>
                    <div>
                      <span>Department</span>
                      <strong>{record.department}</strong>
                    </div>
                    <div>
                      <span>Roll Number</span>
                      <strong>{record.rollNumber}</strong>
                    </div>
                    <div>
                      <span>Program Level</span>
                      <strong>{record.className} (Sec {record.section})</strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ fontStyle: 'italic', color: '#64748B' }}>
              No campus credentials assigned yet.
            </p>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}

export default StudentProfile;
