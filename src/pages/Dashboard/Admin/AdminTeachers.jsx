import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, User, BookOpen, Star, Eye, X, CheckCircle } from 'lucide-react';
import { teachers } from '../../../data/mockData';
import PageHeader from '../../../components/dashboard/PageHeader';
import StatsCard from '../../../components/dashboard/StatsCard';
import './AdminTeachers.css';

const fadeUp = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } },
};

function AdminTeachers() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [instFilter, setInstFilter] = useState('All');
  const [viewTeacher, setViewTeacher] = useState(null);

  const filteredTeachers = teachers.filter((t) => {
    const matchesSearch =
      t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || t.status === statusFilter;
    const matchesInst = instFilter === 'All' || t.institution === instFilter;
    return matchesSearch && matchesStatus && matchesInst;
  });

  const uniqueInstitutions = [...new Set(teachers.map((t) => t.institution))];
  const activeTeachers = teachers.filter((t) => t.status === 'Active').length;

  const stats = [
    { label: 'Total Teachers', value: teachers.length, change: 'All institutions', accent: 'violet', icon: User },
    { label: 'Active Faculty', value: activeTeachers, change: 'Currently teaching', accent: 'emerald', icon: CheckCircle },
    { label: 'Departments', value: [...new Set(teachers.map((t) => t.department))].length, change: 'Across campuses', accent: 'blue', icon: BookOpen },
    { label: 'Avg Rating', value: (teachers.reduce((a, t) => a + t.rating, 0) / teachers.length).toFixed(1), change: 'Student reviews', accent: 'orange', icon: Star },
  ];

  return (
    <motion.div
      className="admin-teachers"
      initial="hidden"
      animate="show"
      variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } }}
    >
      <motion.div variants={fadeUp}>
        <PageHeader
          title="Faculty & Teachers Management"
          subtitle="Monitor teacher assignments, credentials, and course loads across all institutions."
        />
      </motion.div>

      <motion.div className="teachers-stats" variants={fadeUp}>
        {stats.map((stat, i) => (
          <StatsCard key={i} {...stat} delay={i * 0.05} />
        ))}
      </motion.div>

      <motion.div className="teachers-controls" variants={fadeUp}>
        <div className="search-box">
          <Search />
          <input
            type="text"
            placeholder="Search name, email, subject..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="filters-group">
          <div className="filter-select">
            <Filter />
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="On Leave">On Leave</option>
            </select>
          </div>
          <div className="filter-select">
            <Filter />
            <select value={instFilter} onChange={(e) => setInstFilter(e.target.value)}>
              <option value="All">All Institutions</option>
              {uniqueInstitutions.map((inst) => (
                <option key={inst} value={inst}>{inst}</option>
              ))}
            </select>
          </div>
        </div>
      </motion.div>

      <motion.div className="teachers-table-wrapper" variants={fadeUp}>
        <table className="teachers-table">
          <thead>
            <tr>
              <th>Teacher</th>
              <th>Subject</th>
              <th>Institution</th>
              <th>Experience</th>
              <th>Students</th>
              <th>Rating</th>
              <th>Status</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredTeachers.length === 0 ? (
              <tr>
                <td colSpan="8" className="table-empty">
                  <User className="table-empty__icon" />
                  <p>No teachers match your search criteria.</p>
                </td>
              </tr>
            ) : (
              filteredTeachers.map((teacher, index) => (
                <motion.tr
                  key={teacher.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: index * 0.03 }}
                >
                  <td>
                    <div className="teacher-cell">
                      <div className="teacher-cell__avatar">
                        {teacher.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </div>
                      <div>
                        <strong>{teacher.name}</strong>
                        <p>{teacher.email}</p>
                      </div>
                    </div>
                  </td>
                  <td><span className="subject-badge">{teacher.subject}</span></td>
                  <td><span className="inst-text">{teacher.institution}</span></td>
                  <td><span className="exp-text">{teacher.experience}</span></td>
                  <td><span className="count-text">{teacher.students}</span></td>
                  <td>
                    <div className="rating-cell">
                      <Star className="rating-star" />
                      <span>{teacher.rating}</span>
                    </div>
                  </td>
                  <td>
                    <span className={`status-pill status-pill--${teacher.status === 'Active' ? 'approved' : 'pending'}`}>
                      {teacher.status}
                    </span>
                  </td>
                  <td>
                    <div className="table-actions">
                      <button
                        type="button"
                        className="action-icon-btn"
                        title="View Profile"
                        onClick={() => setViewTeacher(teacher)}
                      >
                        <Eye />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))
            )}
          </tbody>
        </table>
      </motion.div>

      <AnimatePresence>
        {viewTeacher && (
          <div className="modal-backdrop">
            <motion.div
              className="modal-content modal-content--profile"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            >
              <div className="modal-header">
                <h2>Teacher Profile</h2>
                <button type="button" className="modal-close" onClick={() => setViewTeacher(null)}>
                  <X />
                </button>
              </div>
              <div className="teacher-profile-details">
                <div className="profile-details-hero">
                  <div className="profile-details-hero__avatar">
                    {viewTeacher.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  <div>
                    <h3>{viewTeacher.name}</h3>
                    <p>{viewTeacher.email}</p>
                    <span className={`status-pill status-pill--${viewTeacher.status === 'Active' ? 'approved' : 'pending'}`}>
                      {viewTeacher.status}
                    </span>
                  </div>
                </div>
                <div className="profile-details-grid">
                  <div className="profile-detail-card">
                    <span>Subject</span>
                    <strong>{viewTeacher.subject}</strong>
                  </div>
                  <div className="profile-detail-card">
                    <span>Department</span>
                    <strong>{viewTeacher.department}</strong>
                  </div>
                  <div className="profile-detail-card">
                    <span>Institution</span>
                    <strong>{viewTeacher.institution}</strong>
                  </div>
                  <div className="profile-detail-card">
                    <span>Experience</span>
                    <strong>{viewTeacher.experience}</strong>
                  </div>
                  <div className="profile-detail-card">
                    <span>Students</span>
                    <strong>{viewTeacher.students} enrolled</strong>
                  </div>
                  <div className="profile-detail-card">
                    <span>Rating</span>
                    <strong>{viewTeacher.rating} / 5.0</strong>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default AdminTeachers;
