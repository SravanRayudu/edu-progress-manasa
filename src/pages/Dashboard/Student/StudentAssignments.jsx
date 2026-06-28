import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Clock, CheckCircle, Filter, Calendar } from 'lucide-react';
import { studentAssignments } from '../../../data/mockData';
import PageHeader from '../../../components/dashboard/PageHeader';
import StatsCard from '../../../components/dashboard/StatsCard';
import './StudentAssignments.css';

const fadeUp = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } },
};

function StudentAssignments() {
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredAssignments = studentAssignments.filter((a) => {
    return statusFilter === 'All' || a.status === statusFilter;
  });

  const pending = studentAssignments.filter((a) => a.status === 'Pending').length;
  const submitted = studentAssignments.filter((a) => a.status === 'Submitted').length;
  const graded = studentAssignments.filter((a) => a.status === 'Graded').length;

  const stats = [
    { label: 'Total Assignments', value: studentAssignments.length, change: 'All courses', accent: 'violet', icon: FileText },
    { label: 'Pending', value: pending, change: 'Need submission', accent: 'orange', icon: Clock },
    { label: 'Submitted', value: submitted, change: 'Awaiting grade', accent: 'blue', icon: CheckCircle },
    { label: 'Graded', value: graded, change: 'Completed', accent: 'emerald', icon: CheckCircle },
  ];

  return (
    <motion.div
      className="student-assignments"
      initial="hidden"
      animate="show"
      variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } }}
    >
      <motion.div variants={fadeUp}>
        <PageHeader
          title="Assignment Planner"
          subtitle="Track your assignments, submissions, and grades across all enrolled courses."
        />
      </motion.div>

      <motion.div className="assignments-stats" variants={fadeUp}>
        {stats.map((stat, i) => (
          <StatsCard key={i} {...stat} delay={i * 0.05} />
        ))}
      </motion.div>

      <motion.div className="assignments-controls" variants={fadeUp}>
        <div className="filter-select">
          <Filter size={16} />
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Submitted">Submitted</option>
            <option value="Graded">Graded</option>
          </select>
        </div>
      </motion.div>

      <motion.div className="assignments-list" variants={fadeUp}>
        {filteredAssignments.map((assignment, index) => (
          <motion.div
            key={assignment.id}
            className={`assignment-card assignment-card--${assignment.status.toLowerCase()}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.04 }}
            whileHover={{ y: -3 }}
          >
            <div className="assignment-card__header">
              <div className="assignment-card__code">{assignment.code}</div>
              <span className={`assignment-status-badge assignment-status-badge--${assignment.status.toLowerCase()}`}>
                {assignment.status === 'Graded' ? `Graded (${assignment.score}/${assignment.maxScore})` : assignment.status}
              </span>
            </div>
            <h3>{assignment.title}</h3>
            <p className="assignment-card__course">{assignment.course}</p>
            <p className="assignment-card__desc">{assignment.description}</p>
            <div className="assignment-card__footer">
              <div className="assignment-card__due">
                <Calendar size={14} />
                <span>Due: {assignment.dueDate}</span>
              </div>
              {assignment.status === 'Graded' && (
                <div className="assignment-card__score">
                  <span>Score: </span>
                  <strong>{assignment.score}/{assignment.maxScore}</strong>
                </div>
              )}
            </div>
            {assignment.status === 'Pending' && (
              <button type="button" className="assignment-submit-btn">
                Submit Assignment
              </button>
            )}
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}

export default StudentAssignments;
