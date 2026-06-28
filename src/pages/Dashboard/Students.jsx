import { motion } from 'framer-motion';
import { Users, Search, Filter, Download, ArrowRight } from 'lucide-react';
import './Students.css';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

function Students() {
  return (
    <motion.div
      className="students-page"
      initial="hidden"
      animate="show"
      variants={{
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.08 } },
      }}
    >
      {/* Header */}
      <motion.div className="students-header" variants={fadeUp}>
        <div className="students-header__text">
          <h1>Student Management</h1>
          <p>Manage student records efficiently.</p>
        </div>
        <div className="students-header__actions">
          <button type="button" className="students-btn students-btn--outline" disabled>
            <Filter /> Filter
          </button>
          <button type="button" className="students-btn students-btn--outline" disabled>
            <Download /> Export
          </button>
          <button type="button" className="students-btn students-btn--primary" disabled>
            <Users /> Add Student
          </button>
        </div>
      </motion.div>

      {/* Search Bar (disabled placeholder) */}
      <motion.div className="students-search" variants={fadeUp}>
        <Search />
        <input
          type="text"
          placeholder="Search students by name, roll number, or department..."
          disabled
        />
      </motion.div>

      {/* Coming Soon Illustration */}
      <motion.div className="students-placeholder" variants={fadeUp}>
        <div className="students-placeholder__illustration">
          <div className="students-placeholder__circle">
            <Users className="students-placeholder__icon" />
          </div>
          <div className="students-placeholder__dots">
            <span />
            <span />
            <span />
          </div>
        </div>
        <h2>Student Management Module</h2>
        <p>
          This module will be implemented in <strong>Phase 5</strong>. You'll be
          able to add, edit, search, and manage student records with a beautiful
          data table and advanced filtering capabilities.
        </p>
        <div className="students-placeholder__features">
          <div className="students-feature">
            <Users />
            <span>Student Profiles</span>
          </div>
          <div className="students-feature">
            <Search />
            <span>Advanced Search</span>
          </div>
          <div className="students-feature">
            <Filter />
            <span>Smart Filters</span>
          </div>
          <div className="students-feature">
            <Download />
            <span>Data Export</span>
          </div>
        </div>
        <button type="button" className="students-placeholder__cta" disabled>
          Coming in Phase 5 <ArrowRight />
        </button>
      </motion.div>
    </motion.div>
  );
}

export default Students;
