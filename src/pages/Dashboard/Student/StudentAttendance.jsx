import { motion } from 'framer-motion';
import { CheckCircle, Clock, AlertCircle, Calendar } from 'lucide-react';
import { studentAttendance } from '../../../data/mockData';
import PageHeader from '../../../components/dashboard/PageHeader';
import StatsCard from '../../../components/dashboard/StatsCard';
import './StudentAttendance.css';

const fadeUp = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } },
};

function StudentAttendance() {
  const totalPresent = studentAttendance.reduce((a, r) => a + r.present, 0);
  const totalClasses = studentAttendance.reduce((a, r) => a + r.total, 0);
  const overallPercentage = totalClasses > 0 ? ((totalPresent / totalClasses) * 100).toFixed(1) : 0;

  const stats = [
    { label: 'Overall Attendance', value: `${overallPercentage}%`, change: 'Across all courses', accent: 'emerald', icon: CheckCircle },
    { label: 'Classes Attended', value: totalPresent, change: `of ${totalClasses} total`, accent: 'blue', icon: Calendar },
    { label: 'Classes Missed', value: totalClasses - totalPresent, change: 'Absent count', accent: 'orange', icon: Clock },
    { label: 'Attendance Status', value: overallPercentage >= 90 ? 'Good' : 'Warning', change: overallPercentage >= 90 ? 'All clear' : 'Action needed', accent: overallPercentage >= 90 ? 'violet' : 'rose', icon: AlertCircle },
  ];

  return (
    <motion.div
      className="student-attendance"
      initial="hidden"
      animate="show"
      variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } }}
    >
      <motion.div variants={fadeUp}>
        <PageHeader
          title="Attendance Tracking"
          subtitle="Monitor your attendance across all enrolled courses and institutions."
        />
      </motion.div>

      <motion.div className="attendance-stats" variants={fadeUp}>
        {stats.map((stat, i) => (
          <StatsCard key={i} {...stat} delay={i * 0.05} />
        ))}
      </motion.div>

      <motion.div className="attendance-summary" variants={fadeUp}>
        <div className="attendance-overall">
          <div className="attendance-circle">
            <svg viewBox="0 0 120 120" className="attendance-ring">
              <circle cx="60" cy="60" r="52" fill="none" stroke="#E5E7EB" strokeWidth="10" />
              <circle
                cx="60" cy="60" r="52" fill="none"
                stroke={overallPercentage >= 90 ? '#10B981' : '#F59E0B'}
                strokeWidth="10"
                strokeDasharray={`${(overallPercentage / 100) * 327} 327`}
                strokeLinecap="round"
                transform="rotate(-90 60 60)"
              />
            </svg>
            <div className="attendance-circle__text">
              <span className="attendance-circle__value">{overallPercentage}%</span>
              <span className="attendance-circle__label">Overall</span>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div className="attendance-table-wrapper" variants={fadeUp}>
        <table className="attendance-table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Course</th>
              <th>Present</th>
              <th>Total Classes</th>
              <th>Percentage</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {studentAttendance.map((record, index) => (
              <motion.tr
                key={record.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: index * 0.03 }}
              >
                <td><span className="course-code">{record.code}</span></td>
                <td><strong>{record.course}</strong></td>
                <td>{record.present}</td>
                <td>{record.total}</td>
                <td>
                  <div className="attendance-bar-cell">
                    <div className="attendance-bar-track">
                      <motion.div
                        className="attendance-bar-fill"
                        initial={{ width: 0 }}
                        animate={{ width: `${record.percentage}%` }}
                        transition={{ duration: 0.6, delay: index * 0.08 }}
                      />
                    </div>
                    <span>{record.percentage}%</span>
                  </div>
                </td>
                <td>
                  <span className={`status-pill status-pill--${record.status === 'Excellent' ? 'approved' : 'pending'}`}>
                    {record.status}
                  </span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </motion.div>
  );
}

export default StudentAttendance;
