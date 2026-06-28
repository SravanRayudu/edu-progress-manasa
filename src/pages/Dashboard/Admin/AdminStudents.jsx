import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users,
  Search,
  Filter,
  Plus,
  X,
  Check,
  Trash2,
  Eye,
  Info,
} from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';
import './AdminStudents.css';

const fadeUp = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } },
};

function AdminStudents() {
  const { assignments, assignStudentProperties, updateStudentStatus, users } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [instFilter, setInstFilter] = useState('All');

  // Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [viewProfileStudent, setViewProfileStudent] = useState(null);

  // Form State for Adding / Assigning
  const [formData, setFormData] = useState({
    email: '',
    institution: 'ABC University',
    school: 'School of Engineering',
    department: 'Computer Science',
    className: 'Year 2',
    section: 'A',
    academicYear: '2026',
    rollNumber: '',
    status: 'Approved',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.email) return;

    assignStudentProperties(formData.email, {
      institution: formData.institution,
      school: formData.school,
      department: formData.department,
      className: formData.className,
      section: formData.section,
      academicYear: formData.academicYear,
      rollNumber: formData.rollNumber || `ROLL-${Math.floor(100 + Math.random() * 900)}`,
      status: formData.status,
    });

    // Reset and close
    setFormData({
      email: '',
      institution: 'ABC University',
      school: 'School of Engineering',
      department: 'Computer Science',
      className: 'Year 2',
      section: 'A',
      academicYear: '2026',
      rollNumber: '',
      status: 'Approved',
    });
    setModalOpen(false);
  };

  // Filtered Assignments list
  const filteredAssignments = assignments.filter((a) => {
    const matchesSearch =
      a.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.institution.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (a.rollNumber && a.rollNumber.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus = statusFilter === 'All' || a.status === statusFilter;
    const matchesInst = instFilter === 'All' || a.institution === instFilter;

    return matchesSearch && matchesStatus && matchesInst;
  });

  const uniqueInstitutions = Array.from(new Set(assignments.map((a) => a.institution)));

  return (
    <motion.div
      className="admin-students"
      initial="hidden"
      animate="show"
      variants={{
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.05 } },
      }}
    >
      {/* Header */}
      <motion.div className="students-header" variants={fadeUp}>
        <div className="students-header__text">
          <h1>Student Approvals & Permissions</h1>
          <p>Assign permissions, approve student registrations, and configure campus access.</p>
        </div>
        <div className="students-header__actions">
          <button
            type="button"
            className="students-btn students-btn--primary"
            onClick={() => setModalOpen(true)}
          >
            <Plus /> Assign Student
          </button>
        </div>
      </motion.div>

      {/* Search & Filter Bar */}
      <motion.div className="students-controls" variants={fadeUp}>
        <div className="search-box">
          <Search />
          <input
            type="text"
            placeholder="Search email, roll no, department..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="filters-group">
          <div className="filter-select">
            <Filter />
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="All">All Statuses</option>
              <option value="Approved">Approved</option>
              <option value="Pending">Pending</option>
              <option value="Rejected">Rejected</option>
              <option value="Deactivated">Deactivated</option>
            </select>
          </div>
          <div className="filter-select">
            <Filter />
            <select value={instFilter} onChange={(e) => setInstFilter(e.target.value)}>
              <option value="All">All Institutions</option>
              {uniqueInstitutions.map((inst) => (
                <option key={inst} value={inst}>
                  {inst}
                </option>
              ))}
            </select>
          </div>
        </div>
      </motion.div>

      {/* Student Assignments Table */}
      <motion.div className="students-table-wrapper" variants={fadeUp}>
        <table className="students-table">
          <thead>
            <tr>
              <th>Student Email</th>
              <th>Institution</th>
              <th>Dept / Year</th>
              <th>Roll Number</th>
              <th>Status</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredAssignments.length === 0 ? (
              <tr>
                <td colSpan="6" className="table-empty">
                  <Info className="table-empty__icon" />
                  <p>No matching student records or permission assignments found.</p>
                </td>
              </tr>
            ) : (
              filteredAssignments.map((record, index) => {
                const matchedUser = users.find(u => u.email.toLowerCase() === record.email.toLowerCase());
                const studentName = matchedUser?.name || 'Assigned Student';
                return (
                  <tr key={index}>
                    <td>
                      <div className="student-cell">
                        <div className="student-cell__avatar">
                          {studentName.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <strong>{studentName}</strong>
                          <p>{record.email}</p>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="inst-cell">
                        <strong>{record.institution}</strong>
                        <p>{record.school}</p>
                      </div>
                    </td>
                    <td>
                      <div className="dept-cell">
                        <strong>{record.department}</strong>
                        <p>{record.className} (Sec {record.section})</p>
                      </div>
                    </td>
                    <td>
                      <span className="roll-badge">{record.rollNumber}</span>
                    </td>
                    <td>
                      <span className={`status-pill status-pill--${record.status.toLowerCase()}`}>
                        {record.status}
                      </span>
                    </td>
                    <td>
                      <div className="table-actions">
                        <button
                          type="button"
                          className="action-icon-btn"
                          title="View Profile Details"
                          onClick={() => setViewProfileStudent({ ...record, name: studentName })}
                        >
                          <Eye />
                        </button>
                        {record.status === 'Pending' && (
                          <>
                            <button
                              type="button"
                              className="action-icon-btn action-icon-btn--success"
                              title="Approve student"
                              onClick={() => updateStudentStatus(record.email, record.institution, 'Approved')}
                            >
                              <Check />
                            </button>
                            <button
                              type="button"
                              className="action-icon-btn action-icon-btn--danger"
                              title="Reject student"
                              onClick={() => updateStudentStatus(record.email, record.institution, 'Rejected')}
                            >
                              <X />
                            </button>
                          </>
                        )}
                        {record.status === 'Approved' && (
                          <button
                            type="button"
                            className="action-icon-btn action-icon-btn--danger"
                            title="Deactivate campus access"
                            onClick={() => updateStudentStatus(record.email, record.institution, 'Deactivated')}
                          >
                            <Trash2 />
                          </button>
                        )}
                        {record.status === 'Deactivated' && (
                          <button
                            type="button"
                            className="action-icon-btn action-icon-btn--success"
                            title="Re-activate campus access"
                            onClick={() => updateStudentStatus(record.email, record.institution, 'Approved')}
                          >
                            <Check />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </motion.div>

      {/* ASSIGN STUDENT MODAL */}
      <AnimatePresence>
        {modalOpen && (
          <div className="modal-backdrop">
            <motion.div
              className="modal-content"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            >
              <div className="modal-header">
                <h2>Assign Student Permissions</h2>
                <button
                  type="button"
                  className="modal-close"
                  onClick={() => setModalOpen(false)}
                >
                  <X />
                </button>
              </div>
              <form onSubmit={handleFormSubmit} className="modal-form">
                <div className="form-group">
                  <label htmlFor="email">Student Registered Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="e.g. john@gmail.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                  <small className="form-help">
                    Note: If a student with this email doesn't have an account, a placeholder profile with password "student123" will be registered.
                  </small>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="institution">Institution</label>
                    <select
                      id="institution"
                      name="institution"
                      value={formData.institution}
                      onChange={handleInputChange}
                    >
                      <option value="ABC University">ABC University</option>
                      <option value="XYZ Training Institute">XYZ Training Institute</option>
                      <option value="Global Institute of Tech">Global Institute of Tech</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="school">School / Campus</label>
                    <input
                      id="school"
                      name="school"
                      type="text"
                      placeholder="e.g. School of Engineering"
                      value={formData.school}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="department">Department</label>
                    <input
                      id="department"
                      name="department"
                      type="text"
                      placeholder="e.g. Computer Science"
                      value={formData.department}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="className">Class / Program</label>
                    <input
                      id="className"
                      name="className"
                      type="text"
                      placeholder="e.g. Year 2 or React Bootcamp"
                      value={formData.className}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="section">Section</label>
                    <input
                      id="section"
                      name="section"
                      type="text"
                      placeholder="e.g. A or Evening"
                      value={formData.section}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="academicYear">Academic Year</label>
                    <input
                      id="academicYear"
                      name="academicYear"
                      type="text"
                      placeholder="e.g. 2026"
                      value={formData.academicYear}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="rollNumber">Roll Number (Optional)</label>
                    <input
                      id="rollNumber"
                      name="rollNumber"
                      type="text"
                      placeholder="Leave blank for auto-generate"
                      value={formData.rollNumber}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="status">Access Status</label>
                    <select
                      id="status"
                      name="status"
                      value={formData.status}
                      onChange={handleInputChange}
                    >
                      <option value="Approved">Approved (Access Active)</option>
                      <option value="Pending">Pending Review</option>
                      <option value="Rejected">Rejected</option>
                      <option value="Deactivated">Deactivated</option>
                    </select>
                  </div>
                </div>

                <div className="modal-footer">
                  <button
                    type="button"
                    className="students-btn students-btn--outline"
                    onClick={() => setModalOpen(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="students-btn students-btn--primary">
                    Confirm Assignment
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* STUDENT PROFILE VIEW MODAL */}
      <AnimatePresence>
        {viewProfileStudent && (
          <div className="modal-backdrop">
            <motion.div
              className="modal-content modal-content--profile"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            >
              <div className="modal-header">
                <h2>Student Profile Details</h2>
                <button
                  type="button"
                  className="modal-close"
                  onClick={() => setViewProfileStudent(null)}
                >
                  <X />
                </button>
              </div>
              <div className="student-profile-details">
                <div className="profile-details-hero">
                  <div className="profile-details-hero__avatar">
                    {viewProfileStudent.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3>{viewProfileStudent.name}</h3>
                    <p>{viewProfileStudent.email}</p>
                    <span className={`status-pill status-pill--${viewProfileStudent.status.toLowerCase()}`}>
                      {viewProfileStudent.status}
                    </span>
                  </div>
                </div>

                <div className="profile-details-grid">
                  <div className="profile-detail-card">
                    <span>Institution</span>
                    <strong>{viewProfileStudent.institution}</strong>
                  </div>
                  <div className="profile-detail-card">
                    <span>School / Campus</span>
                    <strong>{viewProfileStudent.school}</strong>
                  </div>
                  <div className="profile-detail-card">
                    <span>Department</span>
                    <strong>{viewProfileStudent.department}</strong>
                  </div>
                  <div className="profile-detail-card">
                    <span>Class / Program</span>
                    <strong>{viewProfileStudent.className}</strong>
                  </div>
                  <div className="profile-detail-card">
                    <span>Section</span>
                    <strong>{viewProfileStudent.section}</strong>
                  </div>
                  <div className="profile-detail-card">
                    <span>Academic Year</span>
                    <strong>{viewProfileStudent.academicYear}</strong>
                  </div>
                  <div className="profile-detail-card">
                    <span>Roll Number</span>
                    <strong>{viewProfileStudent.rollNumber}</strong>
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

export default AdminStudents;
