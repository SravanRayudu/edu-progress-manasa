import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Plus, Calendar, FileText, CheckCircle, Clock, Pencil } from 'lucide-react';
import { studentAssignments } from '../../../data/mockData';
import { courses } from '../../../data/enterpriseData';
import PageHeader from '../../../components/dashboard/PageHeader';
import StatsCard from '../../../components/dashboard/StatsCard';
import Tab from '../../../components/ui/enterprise/Tab';
import Modal from '../../../components/ui/enterprise/Modal';
import Badge from '../../../components/ui/enterprise/Badge';
import FilterBar from '../../../components/ui/enterprise/FilterBar';
import './AssignmentManagement.css';

const fadeUp = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } },
};

const tabs = [
  { id: 'all', label: 'All', icon: FileText },
  { id: 'pending', label: 'Pending', icon: Clock },
  { id: 'submitted', label: 'Submitted', icon: CheckCircle },
  { id: 'graded', label: 'Graded', icon: Pencil },
];

const studentsList = ['student@edutrack.com', 'john@gmail.com', 'aisha@gmail.com'];

function AssignmentManagement() {
  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({});
  const [showAddModal, setShowAddModal] = useState(false);
  const [showGradeModal, setShowGradeModal] = useState(false);
  const [newAssignment, setNewAssignment] = useState({});
  const [gradeData, setGradeData] = useState({ student: '', score: '', feedback: '' });

  const totalPending = studentAssignments.filter(a => a.status === 'Pending').length;
  const totalSubmitted = studentAssignments.filter(a => a.status === 'Submitted').length;
  const totalGraded = studentAssignments.filter(a => a.status === 'Graded').length;

  const stats = [
    { label: 'Total', value: studentAssignments.length, change: 'All assignments', accent: 'violet', icon: FileText },
    { label: 'Pending', value: totalPending, change: 'Awaiting submission', accent: 'orange', icon: Clock },
    { label: 'Submitted', value: totalSubmitted, change: 'Needs grading', accent: 'blue', icon: CheckCircle },
    { label: 'Graded', value: totalGraded, change: 'Score published', accent: 'emerald', icon: Pencil },
  ];

  const filteredAssignments = useMemo(() => {
    return studentAssignments.filter(a => {
      const matchesSearch = a.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.course.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.code.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = activeTab === 'all' || a.status.toLowerCase() === activeTab;
      const matchesCourse = !filters.course || a.code === filters.course;
      return matchesSearch && matchesStatus && matchesCourse;
    });
  }, [searchTerm, activeTab, filters]);

  const assignmentFilters = [
    { key: 'course', label: 'Course', options: [...new Set(studentAssignments.map(a => a.code))].map(c => ({ value: c, label: c })) },
  ];

  const handleGrade = (assignment) => {
    setGradeData({ student: '', score: '', feedback: '', assignmentTitle: assignment.title });
    setShowGradeModal(true);
  };

  return (
    <motion.div
      className="assignment-page"
      initial="hidden"
      animate="show"
      variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } }}
    >
      <motion.div variants={fadeUp}>
        <PageHeader
          title="Assignment Management"
          subtitle="Create, track, and grade student assignments across all courses."
          action={
            <button className="assignment-add-btn" onClick={() => setShowAddModal(true)}>
              <Plus size={16} /> Add Assignment
            </button>
          }
        />
      </motion.div>

      <motion.div className="assignment-stats" variants={fadeUp}>
        {stats.map((stat, i) => (
          <StatsCard key={i} {...stat} delay={i * 0.05} />
        ))}
      </motion.div>

      <motion.div variants={fadeUp}>
        <Tab tabs={tabs} activeTab={activeTab} onChange={(id) => { setActiveTab(id); setSearchTerm(''); setFilters({}); }} />
      </motion.div>

      <motion.div className="assignment-toolbar" variants={fadeUp}>
        <FilterBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          filters={assignmentFilters}
          onFilterChange={setFilters}
          onClear={() => { setSearchTerm(''); setFilters({}); }}
        />
      </motion.div>

      <motion.div className="assignment-content" variants={fadeUp}>
        <div className="assignment-cards-grid">
          {filteredAssignments.length === 0 ? (
            <p className="assignment-empty">No assignments found.</p>
          ) : (
            filteredAssignments.map((a, i) => (
              <motion.div
                key={a.id}
                className="assignment-card"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <div className="assignment-card__header">
                  <Badge variant="info" size="sm">{a.code}</Badge>
                  <Badge
                    variant={a.status === 'Pending' ? 'warning' : a.status === 'Submitted' ? 'info' : 'success'}
                    size="sm"
                    dot
                  >
                    {a.status}
                  </Badge>
                </div>
                <h3 className="assignment-card__title">{a.title}</h3>
                <p className="assignment-card__course">{a.course}</p>
                <p className="assignment-card__desc">{a.description}</p>
                <div className="assignment-card__footer">
                  <div className="assignment-meta">
                    <Calendar size={14} />
                    <span>Due: {a.dueDate}</span>
                  </div>
                  <div className="assignment-meta">
                    <Pencil size={14} />
                    <span>Max: {a.maxScore}</span>
                  </div>
                </div>
                {a.status === 'Graded' && a.score !== undefined && (
                  <div className="assignment-card__score">
                    <span className="score-label">Score:</span>
                    <span className={`score-value ${a.score >= a.maxScore * 0.9 ? 'score-value--excellent' : a.score >= a.maxScore * 0.7 ? 'score-value--good' : 'score-value--needs'}`}>
                      {a.score}/{a.maxScore}
                    </span>
                    <span className="score-pct">({Math.round((a.score / a.maxScore) * 100)}%)</span>
                  </div>
                )}
                <div className="assignment-card__actions">
                  {a.status === 'Submitted' && (
                    <button className="assignment-grade-btn" onClick={() => handleGrade(a)}>
                      <Pencil size={14} /> Grade
                    </button>
                  )}
                  {a.status === 'Graded' && (
                    <span className="assignment-graded-label">
                      <CheckCircle size={14} /> Graded
                    </span>
                  )}
                </div>
              </motion.div>
            ))
          )}
        </div>
      </motion.div>

      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Add New Assignment" size="md">
        <div className="assignment-form">
          <div className="form-group">
            <label>Title</label>
            <input type="text" placeholder="Assignment title" value={newAssignment.title || ''} onChange={e => setNewAssignment({ ...newAssignment, title: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Course</label>
            <select value={newAssignment.course || ''} onChange={e => setNewAssignment({ ...newAssignment, course: e.target.value })}>
              <option value="">Select Course</option>
              {courses.map(c => (
                <option key={c.code} value={c.code}>{c.code} - {c.name}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea placeholder="Assignment description..." value={newAssignment.description || ''} onChange={e => setNewAssignment({ ...newAssignment, description: e.target.value })} rows={3} />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Due Date</label>
              <input type="date" value={newAssignment.dueDate || ''} onChange={e => setNewAssignment({ ...newAssignment, dueDate: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Max Score</label>
              <input type="number" placeholder="100" value={newAssignment.maxScore || ''} onChange={e => setNewAssignment({ ...newAssignment, maxScore: Number(e.target.value) })} />
            </div>
          </div>
        </div>
        <div slot="footer" className="modal-footer-btns">
          <button className="btn-cancel" onClick={() => setShowAddModal(false)}>Cancel</button>
          <button className="btn-save" onClick={() => { setShowAddModal(false); setNewAssignment({}); }}>Save Assignment</button>
        </div>
      </Modal>

      <Modal isOpen={showGradeModal} onClose={() => setShowGradeModal(false)} title={`Grade: ${gradeData.assignmentTitle || ''}`} size="sm">
        <div className="assignment-form">
          <div className="form-group">
            <label>Student</label>
            <select value={gradeData.student} onChange={e => setGradeData({ ...gradeData, student: e.target.value })}>
              <option value="">Select Student</option>
              {studentsList.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Score</label>
            <input type="number" placeholder="Enter score" value={gradeData.score} onChange={e => setGradeData({ ...gradeData, score: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Feedback</label>
            <textarea placeholder="Enter feedback..." value={gradeData.feedback} onChange={e => setGradeData({ ...gradeData, feedback: e.target.value })} rows={3} />
          </div>
        </div>
        <div slot="footer" className="modal-footer-btns">
          <button className="btn-cancel" onClick={() => setShowGradeModal(false)}>Cancel</button>
          <button className="btn-save" onClick={() => { setShowGradeModal(false); setGradeData({ student: '', score: '', feedback: '' }); }}>Submit Grade</button>
        </div>
      </Modal>
    </motion.div>
  );
}

export default AssignmentManagement;
