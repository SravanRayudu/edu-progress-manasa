import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Users, MapPin, Clock, BookOpen, Eye, X, Layers } from 'lucide-react';
import { classes } from '../../../data/mockData';
import PageHeader from '../../../components/dashboard/PageHeader';
import StatsCard from '../../../components/dashboard/StatsCard';
import './AdminClasses.css';

const fadeUp = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } },
};

function AdminClasses() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [viewClass, setViewClass] = useState(null);

  const filteredClasses = classes.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.institution.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.teacher.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const activeClasses = classes.filter((c) => c.status === 'Active').length;
  const totalStudents = classes.reduce((a, c) => a + c.students, 0);

  const stats = [
    { label: 'Total Classes', value: classes.length, change: 'All institutions', accent: 'violet', icon: Layers },
    { label: 'Active Classes', value: activeClasses, change: 'Currently running', accent: 'emerald', icon: BookOpen },
    { label: 'Total Students', value: totalStudents, change: 'Across all classes', accent: 'blue', icon: Users },
    { label: 'Departments', value: [...new Set(classes.map((c) => c.department))].length, change: 'Unique departments', accent: 'orange', icon: MapPin },
  ];

  return (
    <motion.div
      className="admin-classes"
      initial="hidden"
      animate="show"
      variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } }}
    >
      <motion.div variants={fadeUp}>
        <PageHeader
          title="Class Schedules & Management"
          subtitle="View and manage all classes across institutions, departments, and sections."
        />
      </motion.div>

      <motion.div className="classes-stats" variants={fadeUp}>
        {stats.map((stat, i) => (
          <StatsCard key={i} {...stat} delay={i * 0.05} />
        ))}
      </motion.div>

      <motion.div className="classes-controls" variants={fadeUp}>
        <div className="search-box">
          <Search />
          <input
            type="text"
            placeholder="Search class, institution, teacher..."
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
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>
      </motion.div>

      <motion.div className="classes-grid" variants={fadeUp}>
        {filteredClasses.length === 0 ? (
          <div className="classes-empty">
            <BookOpen className="classes-empty__icon" />
            <p>No classes match your search criteria.</p>
          </div>
        ) : (
          filteredClasses.map((cls, index) => (
            <motion.div
              key={cls.id}
              className="class-card"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.04 }}
              whileHover={{ y: -4, scale: 1.01 }}
            >
              <div className="class-card__top">
                <span className={`status-pill status-pill--${cls.status === 'Active' ? 'approved' : 'deactivated'}`}>
                  {cls.status}
                </span>
                <span className="class-card__semester">Sem {cls.semester}</span>
              </div>
              <h3 className="class-card__name">{cls.name}</h3>
              <p className="class-card__section">Section {cls.section}</p>
              <div className="class-card__meta">
                <div className="class-card__meta-item">
                  <MapPin />
                  <span>{cls.institution}</span>
                </div>
                <div className="class-card__meta-item">
                  <Users />
                  <span>{cls.students} students</span>
                </div>
                <div className="class-card__meta-item">
                  <Clock />
                  <span>{cls.schedule}</span>
                </div>
              </div>
              <div className="class-card__footer">
                <div className="class-card__teacher">
                  <div className="class-card__teacher-avatar">
                    {cls.teacher.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  <span>{cls.teacher}</span>
                </div>
                <button
                  type="button"
                  className="class-card__btn"
                  onClick={() => setViewClass(cls)}
                >
                  <Eye /> View
                </button>
              </div>
            </motion.div>
          ))
        )}
      </motion.div>

      <AnimatePresence>
        {viewClass && (
          <div className="modal-backdrop">
            <motion.div
              className="modal-content"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            >
              <div className="modal-header">
                <h2>Class Details</h2>
                <button type="button" className="modal-close" onClick={() => setViewClass(null)}>
                  <X />
                </button>
              </div>
              <div className="class-detail-grid">
                <div className="profile-detail-card">
                  <span>Class Name</span>
                  <strong>{viewClass.name}</strong>
                </div>
                <div className="profile-detail-card">
                  <span>Section</span>
                  <strong>{viewClass.section}</strong>
                </div>
                <div className="profile-detail-card">
                  <span>Institution</span>
                  <strong>{viewClass.institution}</strong>
                </div>
                <div className="profile-detail-card">
                  <span>Department</span>
                  <strong>{viewClass.department}</strong>
                </div>
                <div className="profile-detail-card">
                  <span>Teacher</span>
                  <strong>{viewClass.teacher}</strong>
                </div>
                <div className="profile-detail-card">
                  <span>Schedule</span>
                  <strong>{viewClass.schedule}</strong>
                </div>
                <div className="profile-detail-card">
                  <span>Students</span>
                  <strong>{viewClass.students} enrolled</strong>
                </div>
                <div className="profile-detail-card">
                  <span>Semester</span>
                  <strong>Semester {viewClass.semester}</strong>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default AdminClasses;
