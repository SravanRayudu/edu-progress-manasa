import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Grid3X3, List, BookOpen, Calendar, Users, DollarSign, Clock, BookMarked } from 'lucide-react';
import { departments, courses, subjects, semesters } from '../../../data/enterpriseData';
import PageHeader from '../../../components/dashboard/PageHeader';
import StatsCard from '../../../components/dashboard/StatsCard';
import Tab from '../../../components/ui/enterprise/Tab';
import Modal from '../../../components/ui/enterprise/Modal';
import Badge from '../../../components/ui/enterprise/Badge';
import FilterBar from '../../../components/ui/enterprise/FilterBar';
import './Academics.css';

const fadeUp = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } },
};

const tabs = [
  { id: 'departments', label: 'Departments', icon: Grid3X3 },
  { id: 'courses', label: 'Courses', icon: BookOpen },
  { id: 'subjects', label: 'Subjects', icon: List },
  { id: 'semesters', label: 'Semesters', icon: Calendar },
];

function Academics() {
  const [activeTab, setActiveTab] = useState('departments');
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [newItem, setNewItem] = useState({});

  const stats = [
    { label: 'Total Departments', value: departments.length, change: 'Across all institutions', accent: 'violet', icon: Grid3X3 },
    { label: 'Total Courses', value: courses.length, change: 'Active programs', accent: 'blue', icon: BookOpen },
    { label: 'Total Subjects', value: subjects.length, change: 'Theory & Practical', accent: 'emerald', icon: List },
    { label: 'Active Semesters', value: semesters.filter(s => s.status === 'Active').length, change: 'Currently running', accent: 'orange', icon: Calendar },
  ];

  const filteredDepartments = useMemo(() => {
    return departments.filter(d =>
      d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.head.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const filteredCourses = useMemo(() => {
    return courses.filter(c => {
      const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.instructor.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesDept = !filters.department || c.department === filters.department;
      const matchesSem = !filters.semester || c.semester === Number(filters.semester);
      return matchesSearch && matchesDept && matchesSem;
    });
  }, [searchTerm, filters]);

  const filteredSubjects = useMemo(() => {
    return subjects.filter(s => {
      const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.code.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = !filters.type || s.type === filters.type;
      return matchesSearch && matchesType;
    });
  }, [searchTerm, filters]);

  const courseFilters = [
    { key: 'department', label: 'Department', options: [...new Set(courses.map(c => c.department))].map(d => ({ value: d, label: d })) },
    { key: 'semester', label: 'Semester', options: [{ value: '1', label: 'Sem 1' }, { value: '2', label: 'Sem 2' }, { value: '3', label: 'Sem 3' }, { value: '5', label: 'Sem 5' }] },
  ];

  const subjectFilters = [
    { key: 'type', label: 'Type', options: [{ value: 'Theory', label: 'Theory' }, { value: 'Practical', label: 'Practical' }] },
  ];

  const handleAdd = () => {
    setShowModal(true);
    setNewItem({});
  };

  const handleSave = () => {
    setShowModal(false);
    setNewItem({});
  };

  const renderDepartments = () => (
    <div className="academics-departments-grid">
      {filteredDepartments.length === 0 ? (
        <p className="academics-empty">No departments found.</p>
      ) : (
        filteredDepartments.map((dept, i) => (
          <motion.div
            key={dept.id}
            className="academics-dept-card"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <div className="academics-dept-card__header">
              <div className="academics-dept-card__icon">
                <Grid3X3 size={18} strokeWidth={2} />
              </div>
              <Badge variant="success" size="sm">Active</Badge>
            </div>
            <h3 className="academics-dept-card__name">{dept.name}</h3>
            <p className="academics-dept-card__head">{dept.head}</p>
            <div className="academics-dept-card__stats">
              <div className="academics-dept-stat"><BookOpen size={14} strokeWidth={2} /><span>{dept.courses} Courses</span></div>
              <div className="academics-dept-stat"><Users size={14} strokeWidth={2} /><span>{dept.students} Students</span></div>
              <div className="academics-dept-stat"><Users size={14} strokeWidth={2} /><span>{dept.teachers} Teachers</span></div>
              <div className="academics-dept-stat"><DollarSign size={14} strokeWidth={2} /><span>${(dept.budget / 1000).toFixed(0)}k Budget</span></div>
            </div>
          </motion.div>
        ))
      )}
    </div>
  );

  const courseColumns = [
    { key: 'code', label: 'Code', sortable: true },
    { key: 'name', label: 'Course Name', sortable: true, render: (val, row) => (
      <div><strong>{val}</strong><p className="text-muted">{row.department}</p></div>
    )},
    { key: 'credits', label: 'Credits', sortable: true },
    { key: 'semester', label: 'Sem', sortable: true, render: (val) => `Sem ${val}` },
    { key: 'enrolled', label: 'Enrolled', sortable: true, render: (val, row) => (
      <div>
        <span>{val}/{row.maxCapacity}</span>
        <div className="capacity-bar"><div className="capacity-bar__fill" style={{ width: `${(val / row.maxCapacity) * 100}%` }} /></div>
      </div>
    )},
    { key: 'instructor', label: 'Instructor', sortable: true },
    { key: 'status', label: 'Status', render: (val) => (
      <Badge variant={val === 'Active' ? 'success' : 'neutral'} size="sm">{val}</Badge>
    )},
  ];

  const subjectColumns = [
    { key: 'code', label: 'Code', sortable: true },
    { key: 'name', label: 'Subject Name', sortable: true },
    { key: 'course', label: 'Course', sortable: true },
    { key: 'credits', label: 'Credits', sortable: true },
    { key: 'hours', label: 'Hours', sortable: true },
    { key: 'type', label: 'Type', render: (val) => (
      <Badge variant={val === 'Theory' ? 'info' : 'success'} size="sm">{val}</Badge>
    )},
  ];

  return (
    <motion.div
      className="academics-page"
      initial="hidden"
      animate="show"
      variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } }}
    >
      <motion.div variants={fadeUp}>
        <PageHeader
          title="Academics Management"
          subtitle="Manage departments, courses, subjects, and academic semesters."
          action={
            <button className="academics-add-btn" onClick={handleAdd}>
              <Plus size={18} strokeWidth={2} /> Add {activeTab.slice(0, -1)}
            </button>
          }
        />
      </motion.div>

      <motion.div className="academics-stats" variants={fadeUp}>
        {stats.map((stat, i) => (
          <StatsCard key={i} {...stat} delay={i * 0.05} />
        ))}
      </motion.div>

      <motion.div variants={fadeUp}>
        <Tab tabs={tabs} activeTab={activeTab} onChange={(id) => { setActiveTab(id); setSearchTerm(''); setFilters({}); }} />
      </motion.div>

      <motion.div className="academics-toolbar" variants={fadeUp}>
        <FilterBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          filters={activeTab === 'courses' ? courseFilters : activeTab === 'subjects' ? subjectFilters : []}
          onFilterChange={setFilters}
          onClear={() => { setSearchTerm(''); setFilters({}); }}
        />
      </motion.div>

      <motion.div className="academics-content" variants={fadeUp}>
        {activeTab === 'departments' && renderDepartments()}
        {activeTab === 'courses' && (
          <div className="academics-table-wrap">
            <table className="academics-table">
              <thead>
                <tr>{courseColumns.map(col => (<th key={col.key}>{col.label}</th>))}</tr>
              </thead>
              <tbody>
                {filteredCourses.length === 0 ? (
                  <tr><td colSpan={courseColumns.length} className="academics-empty">No courses found.</td></tr>
                ) : (
                  filteredCourses.map((course, i) => (
                    <motion.tr key={course.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}>
                      {courseColumns.map(col => (
                        <td key={col.key}>{col.render ? col.render(course[col.key], course) : course[col.key]}</td>
                      ))}
                    </motion.tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
        {activeTab === 'subjects' && (
          <div className="academics-table-wrap">
            <table className="academics-table">
              <thead>
                <tr>{subjectColumns.map(col => (<th key={col.key}>{col.label}</th>))}</tr>
              </thead>
              <tbody>
                {filteredSubjects.length === 0 ? (
                  <tr><td colSpan={subjectColumns.length} className="academics-empty">No subjects found.</td></tr>
                ) : (
                  filteredSubjects.map((sub, i) => (
                    <motion.tr key={sub.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}>
                      {subjectColumns.map(col => (
                        <td key={col.key}>{col.render ? col.render(sub[col.key], sub) : sub[col.key]}</td>
                      ))}
                    </motion.tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
        {activeTab === 'semesters' && (
          <div className="academics-semesters">
            {semesters.map((sem, i) => {
              const start = new Date(sem.startDate);
              const end = new Date(sem.endDate);
              const now = new Date();
              let progress = 0;
              if (sem.status === 'Completed') progress = 100;
              else if (sem.status === 'Active') {
                const total = end - start;
                const elapsed = now - start;
                progress = Math.min(100, Math.max(0, (elapsed / total) * 100));
              }

              return (
                <motion.div
                  key={sem.id}
                  className="academics-semester-card"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <div className="academics-semester-card__header">
                    <div>
                      <h3>{sem.name}</h3>
                      <p>Academic Year {sem.academicYear}</p>
                    </div>
                    <Badge
                      variant={sem.status === 'Active' ? 'success' : sem.status === 'Completed' ? 'info' : 'warning'}
                      size="sm"
                      dot
                    >
                      {sem.status}
                    </Badge>
                  </div>
                  <div className="academics-semester-card__dates">
                    <span><Clock size={14} strokeWidth={2} /> {sem.startDate} to {sem.endDate}</span>
                  </div>
                  <div className="academics-semester-card__progress">
                    <div className="progress-header">
                      <span>Progress</span>
                      <span>{Math.round(progress)}%</span>
                    </div>
                    <div className="progress-bar">
                      <motion.div
                        className={`progress-bar__fill progress-bar__fill--${sem.status.toLowerCase()}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </motion.div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={`Add New ${activeTab.slice(0, -1)}`} size="md">
        <div className="academics-form">
          {activeTab === 'departments' && (
            <>
              <div className="form-group"><label>Department Name</label><input type="text" placeholder="Enter department name" value={newItem.name || ''} onChange={e => setNewItem({ ...newItem, name: e.target.value })} /></div>
              <div className="form-group"><label>Head of Department</label><input type="text" placeholder="Enter head name" value={newItem.head || ''} onChange={e => setNewItem({ ...newItem, head: e.target.value })} /></div>
              <div className="form-group"><label>Institution</label><input type="text" placeholder="Enter institution" value={newItem.institution || ''} onChange={e => setNewItem({ ...newItem, institution: e.target.value })} /></div>
              <div className="form-row">
                <div className="form-group"><label>Budget ($)</label><input type="number" placeholder="0" value={newItem.budget || ''} onChange={e => setNewItem({ ...newItem, budget: Number(e.target.value) })} /></div>
                <div className="form-group"><label>Established</label><input type="number" placeholder="Year" value={newItem.established || ''} onChange={e => setNewItem({ ...newItem, established: Number(e.target.value) })} /></div>
              </div>
            </>
          )}
          {activeTab === 'courses' && (
            <>
              <div className="form-row">
                <div className="form-group"><label>Course Code</label><input type="text" placeholder="e.g. CS-401" value={newItem.code || ''} onChange={e => setNewItem({ ...newItem, code: e.target.value })} /></div>
                <div className="form-group"><label>Credits</label><input type="number" placeholder="0" value={newItem.credits || ''} onChange={e => setNewItem({ ...newItem, credits: Number(e.target.value) })} /></div>
              </div>
              <div className="form-group"><label>Course Name</label><input type="text" placeholder="Enter course name" value={newItem.name || ''} onChange={e => setNewItem({ ...newItem, name: e.target.value })} /></div>
              <div className="form-group"><label>Department</label><select value={newItem.department || ''} onChange={e => setNewItem({ ...newItem, department: e.target.value })}><option value="">Select Department</option>{[...new Set(courses.map(c => c.department))].map(d => (<option key={d} value={d}>{d}</option>))}</select></div>
              <div className="form-group"><label>Instructor</label><input type="text" placeholder="Enter instructor name" value={newItem.instructor || ''} onChange={e => setNewItem({ ...newItem, instructor: e.target.value })} /></div>
              <div className="form-row">
                <div className="form-group"><label>Semester</label><input type="number" placeholder="Sem" value={newItem.semester || ''} onChange={e => setNewItem({ ...newItem, semester: Number(e.target.value) })} /></div>
                <div className="form-group"><label>Max Capacity</label><input type="number" placeholder="0" value={newItem.maxCapacity || ''} onChange={e => setNewItem({ ...newItem, maxCapacity: Number(e.target.value) })} /></div>
              </div>
            </>
          )}
          {activeTab === 'subjects' && (
            <>
              <div className="form-row">
                <div className="form-group"><label>Subject Code</label><input type="text" placeholder="e.g. PF-201" value={newItem.code || ''} onChange={e => setNewItem({ ...newItem, code: e.target.value })} /></div>
                <div className="form-group"><label>Credits</label><input type="number" placeholder="0" value={newItem.credits || ''} onChange={e => setNewItem({ ...newItem, credits: Number(e.target.value) })} /></div>
              </div>
              <div className="form-group"><label>Subject Name</label><input type="text" placeholder="Enter subject name" value={newItem.name || ''} onChange={e => setNewItem({ ...newItem, name: e.target.value })} /></div>
              <div className="form-group"><label>Course</label><select value={newItem.course || ''} onChange={e => setNewItem({ ...newItem, course: e.target.value })}><option value="">Select Course</option>{courses.map(c => (<option key={c.id} value={c.name}>{c.name}</option>))}</select></div>
              <div className="form-row">
                <div className="form-group"><label>Hours</label><input type="number" placeholder="0" value={newItem.hours || ''} onChange={e => setNewItem({ ...newItem, hours: Number(e.target.value) })} /></div>
                <div className="form-group"><label>Type</label><select value={newItem.type || ''} onChange={e => setNewItem({ ...newItem, type: e.target.value })}><option value="">Select Type</option><option value="Theory">Theory</option><option value="Practical">Practical</option></select></div>
              </div>
            </>
          )}
          {activeTab === 'semesters' && (
            <>
              <div className="form-group"><label>Semester Name</label><input type="text" placeholder="e.g. Semester 4" value={newItem.name || ''} onChange={e => setNewItem({ ...newItem, name: e.target.value })} /></div>
              <div className="form-group"><label>Academic Year</label><input type="text" placeholder="e.g. 2026-2027" value={newItem.academicYear || ''} onChange={e => setNewItem({ ...newItem, academicYear: e.target.value })} /></div>
              <div className="form-row">
                <div className="form-group"><label>Start Date</label><input type="date" value={newItem.startDate || ''} onChange={e => setNewItem({ ...newItem, startDate: e.target.value })} /></div>
                <div className="form-group"><label>End Date</label><input type="date" value={newItem.endDate || ''} onChange={e => setNewItem({ ...newItem, endDate: e.target.value })} /></div>
              </div>
            </>
          )}
        </div>
        <div slot="footer" className="modal-footer-btns">
          <button className="btn-cancel" onClick={() => setShowModal(false)}>Cancel</button>
          <button className="btn-save" onClick={handleSave}>Save</button>
        </div>
      </Modal>
    </motion.div>
  );
}

export default Academics;
