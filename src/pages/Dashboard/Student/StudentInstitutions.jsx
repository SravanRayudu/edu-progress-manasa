import { motion } from 'framer-motion';
import { BookOpen, ArrowRight, Activity, MapPin } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './StudentInstitutions.css';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
};

function StudentInstitutions() {
  const { user, assignments } = useAuth();
  const navigate = useNavigate();

  const studentRecords = assignments.filter(
    (a) => a.email.toLowerCase() === user?.email?.toLowerCase() && a.status === 'Approved'
  );

  return (
    <motion.div
      className="student-institutions"
      variants={container}
      initial="hidden"
      animate="show"
    >
      <motion.div className="inst-header" variants={fadeUp}>
        <h1>My Assigned Institutions</h1>
        <p>Access department dashboards, course rosters, schedules, and exam results across your campuses.</p>
      </motion.div>

      {studentRecords.length === 0 ? (
        <motion.div className="inst-empty" variants={fadeUp}>
          <div className="inst-empty__circle">
            <BookOpen />
          </div>
          <h3>No Campus Assignments Active</h3>
          <p>
            You have not been assigned to any institutions. Please contact your system administrator or advisor to map your enrollment record.
          </p>
        </motion.div>
      ) : (
        <motion.div className="inst-grid" variants={container}>
          {studentRecords.map((record, index) => (
            <motion.div
              key={index}
              className="inst-card"
              variants={fadeUp}
              whileHover={{ y: -6, scale: 1.01 }}
              transition={{ duration: 0.2 }}
            >
              <div className="inst-card__top">
                <div className="inst-card__icon">
                  <BookOpen />
                </div>
                <span className="inst-card__tag">Active Access</span>
              </div>
              <div className="inst-card__body">
                <h3>{record.institution}</h3>
                <p className="inst-card__sub"><MapPin size={14} /> {record.school}</p>
                <div className="inst-card__meta">
                  <div>
                    <span>Department</span>
                    <strong>{record.department}</strong>
                  </div>
                  <div>
                    <span>Class & Sec</span>
                    <strong>{record.className} (Sec {record.section})</strong>
                  </div>
                </div>
              </div>
              <button
                type="button"
                className="inst-card__cta"
                onClick={() => navigate(`/dashboard/student/institutions/${encodeURIComponent(record.institution)}`)}
              >
                Access Dashboard <ArrowRight size={16} />
              </button>
            </motion.div>
          ))}
        </motion.div>
      )}
    </motion.div>
  );
}

export default StudentInstitutions;
