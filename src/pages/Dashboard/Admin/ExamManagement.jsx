import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Filter, Clock, FileText, Award, CheckCircle, Calendar, MapPin, BookOpen } from 'lucide-react';
import { exams, examResults, courses } from '../../../data/enterpriseData';
import PageHeader from '../../../components/dashboard/PageHeader';
import StatsCard from '../../../components/dashboard/StatsCard';
import Tab from '../../../components/ui/enterprise/Tab';
import Modal from '../../../components/ui/enterprise/Modal';
import Badge from '../../../components/ui/enterprise/Badge';
import FilterBar from '../../../components/ui/enterprise/FilterBar';
import './ExamManagement.css';

const fadeUp = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } },
};

const tabs = [
  { id: 'upcoming', label: 'Upcoming Exams', icon: Clock },
  { id: 'past', label: 'Past Exams', icon: FileText },
  { id: 'results', label: 'Results', icon: Award },
  { id: 'grades', label: 'Grade Cards', icon: CheckCircle },
];

const gradeDistribution = [
  { grade: 'A+', count: 12 },
  { grade: 'A', count: 28 },
  { grade: 'A-', count: 18 },
  { grade: 'B+', count: 22 },
  { grade: 'B', count: 15 },
  { grade: 'B-', count: 8 },
  { grade: 'C', count: 5 },
  { grade: 'F', count: 2 },
];

const studentsList = ['student@edutrack.com', 'john@gmail.com', 'aisha@gmail.com'];

function ExamManagement() {
  const [activeTab, setActiveTab] = useState('upcoming');
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({});
  const [showAddModal, setShowAddModal] = useState(false);
  const [showGradeModal, setShowGradeModal] = useState(false);
  const [newExam, setNewExam] = useState({});
  const [gradeData, setGradeData] = useState({ student: '', score: '', feedback: '' });

  const upcomingExams = exams.filter(e => e.status === 'Upcoming');
  const pastExams = exams.filter(e => e.status === 'Completed');

  const stats = [
    { label: 'Total Exams', value: exams.length, change: 'All types', accent: 'violet', icon: FileText },
    { label: 'Upcoming', value: upcomingExams.length, change: 'Scheduled soon', accent: 'blue', icon: Clock },
    { label: 'Completed', value: pastExams.length, change: 'Results ready', accent: 'emerald', icon: CheckCircle },
    { label: 'Avg Score', value: examResults.length > 0 ? Math.round(examResults.reduce((a, r) => a + (r.marks / r.totalMarks) * 100, 0) / examResults.length) + '%' : '0%', change: 'Across exams', accent: 'orange', icon: Award },
  ];

  const filteredUpcoming = useMemo(() => {
    return upcomingExams.filter(e =>
      e.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.course.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const filteredPast = useMemo(() => {
    return pastExams.filter(e =>
      e.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.course.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const filteredResults = useMemo(() => {
    return examResults.filter(r => {
      const exam = exams.find(e => e.id === r.exam);
      const matchesSearch = r.student.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (exam && exam.name.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesExam = !filters.exam || r.exam === filters.exam;
      return matchesSearch && matchesExam;
    });
  }, [searchTerm, filters]);

  const studentGrades = useMemo(() => {
    const map = {};
    examResults.forEach(r => {
      if (!map[r.student]) map[r.student] = { results: [], totalPoints: 0, totalCredits: 0 };
      const exam = exams.find(e => e.id === r.exam);
      if (exam) {
        const credits = courses.find(c => c.code === exam.course)?.credits || 3;
        map[r.student].results.push({ ...r, exam, credits });
        map[r.student].totalPoints += r.gradePoint * credits;
        map[r.student].totalCredits += credits;
      }
    });
    return Object.entries(map).map(([student, data]) => ({
      student,
      ...data,
      gpa: data.totalCredits > 0 ? (data.totalPoints / data.totalCredits).toFixed(2) : '0.00',
    }));
  }, []);

  const resultFilters = [
    { key: 'exam', label: 'Exam', options: exams.map(e => ({ value: e.id, label: e.name })) },
  ];

  const examColumns = [
    { key: 'name', label: 'Exam', sortable: true, render: (val, row) => (
      <div>
        <strong>{val}</strong>
        <p className="text-muted">{row.type}</p>
      </div>
    )},
    { key: 'course', label: 'Course', sortable: true },
    { key: 'date', label: 'Date', sortable: true },
    { key: 'time', label: 'Time' },
    { key: 'venue', label: 'Venue', render: (val) => (
      <span className="venue-text"><MapPin size={12} /> {val}</span>
    )},
    { key: 'totalMarks', label: 'Marks', render: (val, row) => `${row.totalMarks}/${row.passingMarks}` },
    { key: 'instructions', label: 'Info', render: (val) => val ? <Badge variant="info" size="sm">Has Info</Badge> : '-' },
  ];

  const resultColumns = [
    { key: 'student', label: 'Student', sortable: true },
    { key: 'examName', label: 'Exam', sortable: true, render: (val) => val || '-' },
    { key: 'marks', label: 'Marks', sortable: true, render: (val, row) => `${val}/${row.totalMarks}` },
    { key: 'grade', label: 'Grade', sortable: true, render: (val) => (
      <Badge variant={val.startsWith('A') ? 'success' : val.startsWith('B') ? 'info' : 'warning'} size="sm">{val}</Badge>
    )},
    { key: 'gradePoint', label: 'GP', sortable: true },
    { key: 'remarks', label: 'Remarks' },
  ];

  const resultColumnsWithExam = resultColumns.map(col =>
    col.key === 'examName'
      ? { ...col, render: (val, row) => { const ex = exams.find(e => e.id === row.exam); return ex ? ex.name : '-'; } }
      : col
  );

  return (
    <motion.div
      className="exam-page"
      initial="hidden"
      animate="show"
      variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } }}
    >
      <motion.div variants={fadeUp}>
        <PageHeader
          title="Examination System"
          subtitle="Schedule exams, manage results, and analyze academic performance."
          action={
            <button className="exam-add-btn" onClick={() => setShowAddModal(true)}>
              <Plus size={16} /> Add Exam
            </button>
          }
        />
      </motion.div>

      <motion.div className="exam-stats" variants={fadeUp}>
        {stats.map((stat, i) => (
          <StatsCard key={i} {...stat} delay={i * 0.05} />
        ))}
      </motion.div>

      <motion.div variants={fadeUp}>
        <Tab tabs={tabs} activeTab={activeTab} onChange={(id) => { setActiveTab(id); setSearchTerm(''); setFilters({}); }} />
      </motion.div>

      {activeTab !== 'grades' && (
        <motion.div className="exam-toolbar" variants={fadeUp}>
          <FilterBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            filters={activeTab === 'results' ? resultFilters : []}
            onFilterChange={setFilters}
            onClear={() => { setSearchTerm(''); setFilters({}); }}
          />
        </motion.div>
      )}

      <motion.div className="exam-content" variants={fadeUp}>
        {activeTab === 'upcoming' && (
          <div className="exam-cards-grid">
            {filteredUpcoming.length === 0 ? (
              <p className="exam-empty">No upcoming exams found.</p>
            ) : (
              filteredUpcoming.map((exam, i) => (
                <motion.div
                  key={exam.id}
                  className="exam-card"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <div className="exam-card__header">
                    <Badge variant="warning" size="sm">{exam.type}</Badge>
                    <Badge variant="info" size="sm">{exam.course}</Badge>
                  </div>
                  <h3 className="exam-card__title">{exam.name}</h3>
                  <div className="exam-card__details">
                    <div className="exam-detail"><Calendar size={14} /><span>{exam.date}</span></div>
                    <div className="exam-detail"><Clock size={14} /><span>{exam.time} ({exam.duration} min)</span></div>
                    <div className="exam-detail"><MapPin size={14} /><span>{exam.venue}</span></div>
                    <div className="exam-detail"><Award size={14} /><span>{exam.totalMarks} marks (pass: {exam.passingMarks})</span></div>
                  </div>
                  {exam.instructions && (
                    <div className="exam-card__instructions">
                      <BookOpen size={14} />
                      <p>{exam.instructions}</p>
                    </div>
                  )}
                </motion.div>
              ))
            )}
          </div>
        )}

        {activeTab === 'past' && (
          <div className="exam-table-wrap">
            <table className="exam-table">
              <thead>
                <tr>
                  {examColumns.map(col => (
                    <th key={col.key}>{col.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredPast.length === 0 ? (
                  <tr><td colSpan={examColumns.length} className="exam-empty">No past exams found.</td></tr>
                ) : (
                  filteredPast.map((exam, i) => (
                    <motion.tr key={exam.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}>
                      {examColumns.map(col => (
                        <td key={col.key}>{col.render ? col.render(exam[col.key], exam) : exam[col.key]}</td>
                      ))}
                    </motion.tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'results' && (
          <div className="exam-table-wrap">
            <table className="exam-table">
              <thead>
                <tr>
                  {resultColumnsWithExam.map(col => (
                    <th key={col.key}>{col.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredResults.length === 0 ? (
                  <tr><td colSpan={resultColumnsWithExam.length} className="exam-empty">No results found.</td></tr>
                ) : (
                  filteredResults.map((r, i) => (
                    <motion.tr key={r.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}>
                      {resultColumnsWithExam.map(col => (
                        <td key={col.key}>{col.render ? col.render(r[col.key], r) : r[col.key]}</td>
                      ))}
                    </motion.tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'grades' && (
          <div className="exam-grades">
            <div className="grades-grid">
              {studentGrades.map((sg, i) => (
                <motion.div
                  key={sg.student}
                  className="grade-card"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <div className="grade-card__header">
                    <div className="grade-card__avatar">
                      {sg.student.split('@')[0].slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h3>{sg.student}</h3>
                      <p>GPA: {sg.gpa} | Credits: {sg.totalCredits}</p>
                    </div>
                  </div>
                  <div className="grade-card__breakdown">
                    {sg.results.map((r, j) => (
                      <div key={j} className="grade-breakdown-item">
                        <span className="grade-course">{r.exam?.course || '-'}</span>
                        <span className="grade-score">{r.marks}/{r.totalMarks}</span>
                        <Badge variant={r.grade.startsWith('A') ? 'success' : 'info'} size="sm">{r.grade}</Badge>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="grade-analysis">
              <h3 className="section-title">Performance Analysis</h3>
              <div className="grade-chart">
                {gradeDistribution.map((g, i) => (
                  <motion.div
                    key={g.grade}
                    className="grade-bar-group"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <div className="grade-bar-wrapper">
                      <motion.div
                        className="grade-bar"
                        initial={{ height: 0 }}
                        animate={{ height: `${g.count * 6}px` }}
                        transition={{ duration: 0.5, delay: i * 0.05 }}
                      />
                    </div>
                    <span className="grade-label">{g.grade}</span>
                    <span className="grade-count">{g.count}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        )}
      </motion.div>

      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Add New Exam" size="md">
        <div className="exam-form">
          <div className="form-group">
            <label>Exam Name</label>
            <input type="text" placeholder="e.g. Midterm Exam" value={newExam.name || ''} onChange={e => setNewExam({ ...newExam, name: e.target.value })} />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Course</label>
              <select value={newExam.course || ''} onChange={e => setNewExam({ ...newExam, course: e.target.value })}>
                <option value="">Select Course</option>
                {courses.map(c => (
                  <option key={c.id} value={c.code}>{c.code} - {c.name}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Type</label>
              <select value={newExam.type || ''} onChange={e => setNewExam({ ...newExam, type: e.target.value })}>
                <option value="">Select Type</option>
                <option value="Quiz">Quiz</option>
                <option value="Midterm">Midterm</option>
                <option value="Final">Final</option>
                <option value="Practical">Practical</option>
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Date</label>
              <input type="date" value={newExam.date || ''} onChange={e => setNewExam({ ...newExam, date: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Time</label>
              <input type="text" placeholder="e.g. 09:00 - 11:00" value={newExam.time || ''} onChange={e => setNewExam({ ...newExam, time: e.target.value })} />
            </div>
          </div>
          <div className="form-group">
            <label>Venue</label>
            <input type="text" placeholder="e.g. Hall A" value={newExam.venue || ''} onChange={e => setNewExam({ ...newExam, venue: e.target.value })} />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Total Marks</label>
              <input type="number" placeholder="0" value={newExam.totalMarks || ''} onChange={e => setNewExam({ ...newExam, totalMarks: Number(e.target.value) })} />
            </div>
            <div className="form-group">
              <label>Passing Marks</label>
              <input type="number" placeholder="0" value={newExam.passingMarks || ''} onChange={e => setNewExam({ ...newExam, passingMarks: Number(e.target.value) })} />
            </div>
          </div>
          <div className="form-group">
            <label>Instructions</label>
            <textarea placeholder="Exam instructions..." value={newExam.instructions || ''} onChange={e => setNewExam({ ...newExam, instructions: e.target.value })} rows={3} />
          </div>
        </div>
        <div slot="footer" className="modal-footer-btns">
          <button className="btn-cancel" onClick={() => setShowAddModal(false)}>Cancel</button>
          <button className="btn-save" onClick={() => { setShowAddModal(false); setNewExam({}); }}>Save Exam</button>
        </div>
      </Modal>

      <Modal isOpen={showGradeModal} onClose={() => setShowGradeModal(false)} title="Grade Assignment" size="sm">
        <div className="exam-form">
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

export default ExamManagement;
