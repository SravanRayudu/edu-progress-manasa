import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  Download,
  Printer,
  Filter,
  CheckCircle,
} from 'lucide-react';
import PageHeader from '../../../components/dashboard/PageHeader';
import StatsCard from '../../../components/dashboard/StatsCard';
import Tab from '../../../components/ui/enterprise/Tab';
import FilterBar from '../../../components/ui/enterprise/FilterBar';
import EnterpriseTable from '../../../components/ui/enterprise/EnterpriseTable';
import Badge from '../../../components/ui/enterprise/Badge';
import Pagination from '../../../components/ui/enterprise/Pagination';
import {
  courses,
  departments,
  attendanceRecords,
  exams,
  examResults,
  subjects,
} from '../../../data/enterpriseData';
import {
  institutions,
  studentResults,
  studentAttendance,
} from '../../../data/mockData';
import './ReportsManagement.css';

const PAGE_SIZE = 8;

const tabs = [
  { id: 'student', label: 'Student Reports', icon: FileText },
  { id: 'attendance', label: 'Attendance Reports', icon: FileText },
  { id: 'exam', label: 'Exam Reports', icon: FileText },
  { id: 'performance', label: 'Performance Reports', icon: FileText },
  { id: 'department', label: 'Department Reports', icon: FileText },
];

const gradeColors = {
  'A+': '#10b981',
  A: '#10b981',
  'A-': '#34d399',
  'B+': '#3b82f6',
  B: '#3b82f6',
  'B-': '#60a5fa',
  'C+': '#f59e0b',
  C: '#f59e0b',
  D: '#f97316',
  F: '#ef4444',
};

function ReportsManagement() {
  const [activeTab, setActiveTab] = useState('student');
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [toast, setToast] = useState(null);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 2500);
  };

  const studentColumns = [
    { key: 'course', label: 'Course', sortable: true },
    { key: 'code', label: 'Code', sortable: true },
    { key: 'credits', label: 'Credits', sortable: true },
    { key: 'grade', label: 'Grade', sortable: true, render: (v) => <Badge variant="violet" size="sm">{v}</Badge> },
    { key: 'points', label: 'Points', sortable: true },
    { key: 'semester', label: 'Semester', sortable: true },
    { key: 'institution', label: 'Institution', sortable: true },
  ];

  const filteredStudentData = useMemo(() => {
    let data = studentResults;
    if (searchTerm) {
      data = data.filter(
        (d) =>
          d.course.toLowerCase().includes(searchTerm.toLowerCase()) ||
          d.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
          d.institution.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (filters.department) {
      data = data.filter((d) => {
        const dept = courses.find((c) => c.code === d.code)?.department;
        return dept === filters.department;
      });
    }
    return data;
  }, [searchTerm, filters]);

  const totalPages = Math.ceil(filteredStudentData.length / PAGE_SIZE);
  const pagedStudentData = filteredStudentData.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const attendanceByCourse = useMemo(() => {
    const grouped = {};
    courses.forEach((c) => {
      const records = attendanceRecords.filter((a) => a.course === c.code);
      const present = records.filter((r) => r.status === 'Present').length;
      const total = records.length || 1;
      grouped[c.code] = {
        ...c,
        totalClasses: total,
        present,
        percentage: ((present / total) * 100).toFixed(1),
      };
    });
    return Object.values(grouped);
  }, []);

  const gradeDistribution = useMemo(() => {
    const dist = {};
    examResults.forEach((r) => {
      dist[r.grade] = (dist[r.grade] || 0) + 1;
    });
    return Object.entries(dist).sort((a, b) => b[1] - a[1]);
  }, []);

  const maxGradeCount = Math.max(...gradeDistribution.map(([, c]) => c), 1);

  const performanceData = useMemo(() => {
    return studentResults.map((r) => ({
      ...r,
      gpa: r.points,
    }));
  }, []);

  const filteredAttendance = useMemo(() => {
    let data = attendanceByCourse;
    if (searchTerm) {
      data = data.filter(
        (d) =>
          d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          d.code.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    return data;
  }, [searchTerm, attendanceByCourse]);

  const handleExport = (type) => {
    showToast(`${type} export started. Your download will begin shortly.`);
  };

  const renderStudentReports = () => (
    <div className="rm-section">
      <div className="rm-export-bar">
        <button className="rm-export-btn rm-export-btn--pdf" onClick={() => handleExport('PDF')}>
          <Download size={14} /> Export PDF
        </button>
        <button className="rm-export-btn rm-export-btn--excel" onClick={() => handleExport('Excel')}>
          <Download size={14} /> Export Excel
        </button>
        <button className="rm-export-btn rm-export-btn--print" onClick={() => handleExport('Print')}>
          <Printer size={14} /> Print
        </button>
      </div>
      <EnterpriseTable
        columns={studentColumns}
        data={pagedStudentData}
        emptyMessage="No student records found."
      />
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        totalItems={filteredStudentData.length}
        pageSize={PAGE_SIZE}
      />
    </div>
  );

  const renderAttendanceReports = () => (
    <div className="rm-section">
      <div className="rm-export-bar">
        <button className="rm-export-btn rm-export-btn--pdf" onClick={() => handleExport('PDF')}>
          <Download size={14} /> Export PDF
        </button>
        <button className="rm-export-btn rm-export-btn--excel" onClick={() => handleExport('Excel')}>
          <Download size={14} /> Export Excel
        </button>
      </div>
      <div className="rm-attendance-grid">
        {filteredAttendance.map((item, i) => (
          <motion.div
            key={item.code}
            className="rm-attendance-card"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <div className="rm-attendance-card__header">
              <div>
                <h4>{item.name}</h4>
                <p>{item.code} - {item.department}</p>
              </div>
              <Badge
                variant={parseFloat(item.percentage) >= 90 ? 'emerald' : parseFloat(item.percentage) >= 75 ? 'orange' : 'red'}
                size="sm"
              >
                {item.percentage}%
              </Badge>
            </div>
            <div className="rm-progress-bar">
              <motion.div
                className="rm-progress-bar__fill"
                initial={{ width: 0 }}
                animate={{ width: `${item.percentage}%` }}
                transition={{ duration: 0.8, delay: i * 0.05 }}
              />
            </div>
            <div className="rm-attendance-card__footer">
              <span>{item.present}/{item.totalClasses} classes attended</span>
              <span>{item.instructor}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderExamReports = () => (
    <div className="rm-section">
      <div className="rm-export-bar">
        <button className="rm-export-btn rm-export-btn--pdf" onClick={() => handleExport('PDF')}>
          <Download size={14} /> Export PDF
        </button>
        <button className="rm-export-btn rm-export-btn--excel" onClick={() => handleExport('Excel')}>
          <Download size={14} /> Export Excel
        </button>
      </div>
      <div className="rm-exam-grid">
        <div className="rm-chart-panel">
          <h4>Grade Distribution</h4>
          <div className="rm-bar-chart">
            {gradeDistribution.map(([grade, count], i) => (
              <div key={grade} className="rm-bar-chart__row">
                <span className="rm-bar-chart__label">{grade}</span>
                <div className="rm-bar-chart__track">
                  <motion.div
                    className="rm-bar-chart__bar"
                    style={{ background: gradeColors[grade] || '#6366f1' }}
                    initial={{ width: 0 }}
                    animate={{ width: `${(count / maxGradeCount) * 100}%` }}
                    transition={{ duration: 0.6, delay: i * 0.08 }}
                  />
                </div>
                <span className="rm-bar-chart__value">{count}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rm-chart-panel">
          <h4>Exam Summary</h4>
          <div className="rm-exam-list">
            {exams.map((exam, i) => (
              <motion.div
                key={exam.id}
                className="rm-exam-item"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <div className="rm-exam-item__info">
                  <h5>{exam.name}</h5>
                  <p>{exam.course} - {exam.type}</p>
                </div>
                <div className="rm-exam-item__meta">
                  <Badge variant={exam.status === 'Completed' ? 'emerald' : 'violet'} size="sm">
                    {exam.status}
                  </Badge>
                  <span>{exam.totalMarks} marks</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderPerformanceReports = () => {
    const avgGPA = (
      performanceData.reduce((sum, r) => sum + r.gpa, 0) / performanceData.length
    ).toFixed(2);
    const totalCredits = performanceData.reduce((sum, r) => sum + r.credits, 0);

    return (
      <div className="rm-section">
        <div className="rm-export-bar">
          <button className="rm-export-btn rm-export-btn--pdf" onClick={() => handleExport('PDF')}>
            <Download size={14} /> Export PDF
          </button>
          <button className="rm-export-btn rm-export-btn--excel" onClick={() => handleExport('Excel')}>
            <Download size={14} /> Export Excel
          </button>
        </div>
        <div className="rm-perf-stats">
          <div className="rm-perf-stat">
            <span>Overall GPA</span>
            <strong>{avgGPA}</strong>
          </div>
          <div className="rm-perf-stat">
            <span>Total Credits</span>
            <strong>{totalCredits}</strong>
          </div>
          <div className="rm-perf-stat">
            <span>Courses Completed</span>
            <strong>{performanceData.length}</strong>
          </div>
          <div className="rm-perf-stat">
            <span>Highest Grade</span>
            <strong>A+</strong>
          </div>
        </div>
        <div className="rm-chart-panel">
          <h4>Course-wise GPA Breakdown</h4>
          <div className="rm-gpa-chart">
            {performanceData.map((item, i) => (
              <div key={item.id} className="rm-gpa-row">
                <div className="rm-gpa-row__info">
                  <span className="rm-gpa-row__code">{item.code}</span>
                  <span className="rm-gpa-row__name">{item.course}</span>
                </div>
                <div className="rm-gpa-row__bar-track">
                  <motion.div
                    className="rm-gpa-row__bar"
                    initial={{ width: 0 }}
                    animate={{ width: `${(item.gpa / 4) * 100}%` }}
                    transition={{ duration: 0.7, delay: i * 0.06 }}
                  />
                </div>
                <div className="rm-gpa-row__grade">
                  <Badge variant="violet" size="sm">{item.grade}</Badge>
                  <span>{item.gpa.toFixed(1)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderDepartmentReports = () => (
    <div className="rm-section">
      <div className="rm-dept-grid">
        {departments.map((dept, i) => (
          <motion.div
            key={dept.id}
            className="rm-dept-card"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            whileHover={{ y: -3, scale: 1.01 }}
          >
            <div className="rm-dept-card__header">
              <h4>{dept.name}</h4>
              <Badge variant="emerald" size="sm">{dept.status}</Badge>
            </div>
            <p className="rm-dept-card__institution">{dept.institution}</p>
            <div className="rm-dept-card__stats">
              <div className="rm-dept-card__stat">
                <span>Students</span>
                <strong>{dept.students}</strong>
              </div>
              <div className="rm-dept-card__stat">
                <span>Teachers</span>
                <strong>{dept.teachers}</strong>
              </div>
              <div className="rm-dept-card__stat">
                <span>Courses</span>
                <strong>{dept.courses}</strong>
              </div>
              <div className="rm-dept-card__stat">
                <span>Budget</span>
                <strong>${(dept.budget / 1000).toFixed(0)}K</strong>
              </div>
            </div>
            <div className="rm-dept-card__bar">
              <motion.div
                className="rm-dept-card__bar-fill"
                initial={{ width: 0 }}
                animate={{ width: `${(dept.students / 500) * 100}%` }}
                transition={{ duration: 0.8, delay: i * 0.06 }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'student':
        return renderStudentReports();
      case 'attendance':
        return renderAttendanceReports();
      case 'exam':
        return renderExamReports();
      case 'performance':
        return renderPerformanceReports();
      case 'department':
        return renderDepartmentReports();
      default:
        return null;
    }
  };

  return (
    <motion.div
      className="rm-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <PageHeader
        title="Reports & Analytics"
        subtitle="Generate, view, and export comprehensive reports across all modules."
        action={
          <button className="rm-export-all-btn" onClick={() => handleExport('All Reports')}>
            <Download size={14} /> Export All
          </button>
        }
      />

      <Tab tabs={tabs} activeTab={activeTab} onChange={(id) => { setActiveTab(id); setCurrentPage(1); setSearchTerm(''); setFilters({}); }} />

      <FilterBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        filters={[
          { key: 'department', label: 'All Departments', options: departments.map((d) => ({ value: d.name, label: d.name })) },
          { key: 'institution', label: 'All Institutions', options: institutions.map((i) => ({ value: i.name, label: i.name })) },
        ]}
        onFilterChange={setFilters}
        onClear={() => { setSearchTerm(''); setFilters({}); }}
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          {renderContent()}
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            className="rm-toast"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.25 }}
          >
            <CheckCircle size={16} /> {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default ReportsManagement;
