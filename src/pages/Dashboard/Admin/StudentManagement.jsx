import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Users, UserPlus, Eye, Pencil, Trash2,
  Check, X, Phone, BookOpen, Calendar,
  Award, Clock, Activity, User, MapPin, Hash,
} from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';
import { studentTimeline, studentResults, studentAttendance } from '../../../data/enterpriseData';
import { institutions } from '../../../data/mockData';
import PageHeader from '../../../components/dashboard/PageHeader';
import StatsCard from '../../../components/dashboard/StatsCard';
import FilterBar from '../../../components/ui/enterprise/FilterBar';
import EnterpriseTable from '../../../components/ui/enterprise/EnterpriseTable';
import Pagination from '../../../components/ui/enterprise/Pagination';
import Modal from '../../../components/ui/enterprise/Modal';
import Tab from '../../../components/ui/enterprise/Tab';
import Badge from '../../../components/ui/enterprise/Badge';
import Avatar from '../../../components/ui/enterprise/Avatar';
import EmptyState from '../../../components/ui/enterprise/EmptyState';
import './StudentManagement.css';

const PAGE_SIZE = 8;

const STUDENT_TABS = [
  { id: 'overview', label: 'Overview', icon: User },
  { id: 'academic', label: 'Academic', icon: BookOpen },
  { id: 'attendance', label: 'Attendance', icon: Clock },
  { id: 'activity', label: 'Activity', icon: Activity },
];

const timelineIconMap = {
  book: BookOpen, check: Check, x: X, award: Award,
  dollar: Users, edit: Pencil,
};

const INITIAL_FORM = {
  name: '', email: '', phone: '',
  institution: 'ABC University', department: 'Computer Science',
  className: 'Year 2', section: 'A', rollNumber: '',
};

function StudentManagement() {
  const { assignments, users, assignStudentProperties, updateStudentStatus } = useAuth();

  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [sortConfig] = useState({ key: null, direction: 'asc' });
  const [showAddModal, setShowAddModal] = useState(false);
  const [showProfile, setShowProfile] = useState(null);
  const [profileTab, setProfileTab] = useState('overview');
  const [formData, setFormData] = useState(INITIAL_FORM);

  const allStudents = useMemo(() => {
    return assignments.map((a) => {
      const user = users.find((u) => u.email.toLowerCase() === a.email.toLowerCase());
      const statusMap = { Approved: 'Active', Pending: 'Pending', Rejected: 'Inactive', Deactivated: 'Inactive' };
      return {
        id: `${a.email}-${a.institution}`,
        name: user?.name || a.email.split('@')[0],
        email: a.email,
        phone: user?.phone || '\u2014',
        institution: a.institution,
        department: a.department,
        className: a.className,
        section: a.section,
        rollNumber: a.rollNumber,
        status: statusMap[a.status] || a.status,
        rawStatus: a.status,
        school: a.school,
        academicYear: a.academicYear,
      };
    });
  }, [assignments, users]);

  const stats = useMemo(() => {
    const total = allStudents.length;
    const active = allStudents.filter((s) => s.status === 'Active').length;
    const pending = allStudents.filter((s) => s.status === 'Pending').length;
    const inactive = allStudents.filter((s) => s.status === 'Inactive').length;
    return [
      { icon: Users, label: 'Total Students', value: total, change: 'All institutions', accent: 'violet' },
      { icon: Check, label: 'Active', value: active, change: `${total ? Math.round((active / total) * 100) : 0}% of total`, accent: 'emerald' },
      { icon: Clock, label: 'Pending', value: pending, change: 'Awaiting approval', accent: 'orange' },
      { icon: X, label: 'Inactive', value: inactive, change: 'Suspended / Rejected', accent: 'rose' },
    ];
  }, [allStudents]);

  const uniqueInstitutions = useMemo(() => [...new Set(allStudents.map((s) => s.institution))], [allStudents]);

  const filterDefs = [
    {
      key: 'status', label: 'All Status',
      options: [
        { value: 'Active', label: 'Active' },
        { value: 'Pending', label: 'Pending' },
        { value: 'Inactive', label: 'Inactive' },
      ],
    },
    {
      key: 'institution', label: 'All Institutions',
      options: uniqueInstitutions.map((i) => ({ value: i, label: i })),
    },
  ];

  const filteredStudents = useMemo(() => {
    return allStudents.filter((s) => {
      const term = searchTerm.toLowerCase();
      const matchSearch = !term || s.name.toLowerCase().includes(term) || s.email.toLowerCase().includes(term) || s.department.toLowerCase().includes(term) || (s.rollNumber && s.rollNumber.toLowerCase().includes(term));
      const matchStatus = !filters.status || s.status === filters.status;
      const matchInst = !filters.institution || s.institution === filters.institution;
      return matchSearch && matchStatus && matchInst;
    });
  }, [allStudents, searchTerm, filters]);

  const sortedStudents = useMemo(() => {
    const data = [...filteredStudents];
    if (sortConfig.key) {
      data.sort((a, b) => {
        const va = a[sortConfig.key] ?? '';
        const vb = b[sortConfig.key] ?? '';
        const cmp = typeof va === 'string' ? va.localeCompare(vb) : va - vb;
        return sortConfig.direction === 'asc' ? cmp : -cmp;
      });
    }
    return data;
  }, [filteredStudents, sortConfig]);

  const totalPages = Math.ceil(sortedStudents.length / PAGE_SIZE);
  const pagedStudents = sortedStudents.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const handleFilterChange = (f) => { setFilters(f); setCurrentPage(1); };
  const handleSearch = (v) => { setSearchTerm(v); setCurrentPage(1); };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
  };

  const handleAddStudent = (e) => {
    e.preventDefault();
    if (!formData.email) return;
    assignStudentProperties(formData.email, {
      institution: formData.institution,
      school: formData.institution,
      department: formData.department,
      className: formData.className,
      section: formData.section,
      academicYear: '2026',
      rollNumber: formData.rollNumber || `STU-${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'Pending',
    });
    setFormData(INITIAL_FORM);
    setShowAddModal(false);
  };

  const handleStatusChange = (email, institution, status) => {
    updateStudentStatus(email, institution, status);
  };

  const columns = [
    {
      key: 'name', label: 'Name', sortable: true,
      render: (_, row) => (
        <div className="sm-student-cell">
          <Avatar name={row.name} size="sm" />
          <div>
            <strong>{row.name}</strong>
            <span className="sm-student-cell__email">{row.email}</span>
          </div>
        </div>
      ),
    },
    { key: 'email', label: 'Email', sortable: true, render: (v) => <span className="sm-email-text">{v}</span> },
    { key: 'institution', label: 'Institution', sortable: true },
    { key: 'department', label: 'Department', sortable: true },
    { key: 'className', label: 'Class', sortable: true, render: (v, row) => <span>{v} ({row.section})</span> },
    {
      key: 'status', label: 'Status', sortable: true,
      render: (v) => {
        const variant = v === 'Active' ? 'success' : v === 'Pending' ? 'warning' : 'error';
        return <Badge variant={variant} dot>{v}</Badge>;
      },
    },
    {
      key: 'actions', label: 'Actions',
      render: (_, row) => (
        <div className="sm-actions">
          <button className="sm-action-btn" title="View Profile" onClick={(e) => { e.stopPropagation(); setShowProfile(row); setProfileTab('overview'); }}>
            <Eye size={15} strokeWidth={2} />
          </button>
          {row.rawStatus === 'Pending' && (
            <>
              <button className="sm-action-btn sm-action-btn--success" title="Approve" onClick={(e) => { e.stopPropagation(); handleStatusChange(row.email, row.institution, 'Approved'); }}>
                <Check size={15} strokeWidth={2} />
              </button>
              <button className="sm-action-btn sm-action-btn--danger" title="Reject" onClick={(e) => { e.stopPropagation(); handleStatusChange(row.email, row.institution, 'Rejected'); }}>
                <X size={15} strokeWidth={2} />
              </button>
            </>
          )}
          {row.rawStatus === 'Approved' && (
            <button className="sm-action-btn sm-action-btn--danger" title="Deactivate" onClick={(e) => { e.stopPropagation(); handleStatusChange(row.email, row.institution, 'Deactivated'); }}>
              <Trash2 size={15} strokeWidth={2} />
            </button>
          )}
          {row.rawStatus === 'Deactivated' && (
            <button className="sm-action-btn sm-action-btn--success" title="Reactivate" onClick={(e) => { e.stopPropagation(); handleStatusChange(row.email, row.institution, 'Approved'); }}>
              <Check size={15} strokeWidth={2} />
            </button>
          )}
        </div>
      ),
    },
  ];

  const renderProfileTab = () => {
    if (!showProfile) return null;
    switch (profileTab) {
      case 'overview':
        return (
          <div className="sm-profile-overview">
            <div className="sm-profile-hero">
              <Avatar name={showProfile.name} size="xl" />
              <div>
                <h3>{showProfile.name}</h3>
                <p>{showProfile.email}</p>
                <Badge variant={showProfile.status === 'Active' ? 'success' : showProfile.status === 'Pending' ? 'warning' : 'error'} dot>{showProfile.status}</Badge>
              </div>
            </div>
            <div className="sm-profile-grid">
              <div className="sm-profile-card"><Phone size={16} strokeWidth={2} /><span>Phone</span><strong>{showProfile.phone}</strong></div>
              <div className="sm-profile-card"><MapPin size={16} strokeWidth={2} /><span>Institution</span><strong>{showProfile.institution}</strong></div>
              <div className="sm-profile-card"><BookOpen size={16} strokeWidth={2} /><span>Department</span><strong>{showProfile.department}</strong></div>
              <div className="sm-profile-card"><Calendar size={16} strokeWidth={2} /><span>Class</span><strong>{showProfile.className} &mdash; Sec {showProfile.section}</strong></div>
              <div className="sm-profile-card"><Hash size={16} strokeWidth={2} /><span>Roll Number</span><strong>{showProfile.rollNumber}</strong></div>
              <div className="sm-profile-card"><Award size={16} strokeWidth={2} /><span>Academic Year</span><strong>{showProfile.academicYear}</strong></div>
            </div>
          </div>
        );
      case 'academic':
        return (
          <div className="sm-profile-academic">
            {studentResults.length === 0 ? (
              <EmptyState icon={BookOpen} title="No Academic Records" description="This student has no enrolled courses yet." />
            ) : (
              <div className="sm-results-list">
                {studentResults.map((r) => (
                  <div key={r.id} className="sm-result-row">
                    <div className="sm-result-row__info">
                      <strong>{r.course}</strong>
                      <span>{r.code} &mdash; {r.credits} Credits &mdash; Semester {r.semester}</span>
                    </div>
                    <div className="sm-result-row__grade">
                      <Badge variant={r.points >= 3.7 ? 'success' : r.points >= 3.0 ? 'warning' : 'error'}>{r.grade}</Badge>
                      <span className="sm-gpa">{r.points.toFixed(1)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      case 'attendance':
        return (
          <div className="sm-profile-attendance">
            {studentAttendance.length === 0 ? (
              <EmptyState icon={Clock} title="No Attendance Data" description="Attendance records will appear here." />
            ) : (
              <div className="sm-attendance-list">
                {studentAttendance.map((a) => (
                  <div key={a.id} className="sm-attendance-row">
                    <div className="sm-attendance-row__info">
                      <strong>{a.course}</strong>
                      <span>{a.code}</span>
                    </div>
                    <div className="sm-attendance-row__bar">
                      <div className="sm-attendance-bar">
                        <div className="sm-attendance-bar__fill" style={{ width: `${a.percentage}%` }} />
                      </div>
                      <span className="sm-attendance-pct">{a.percentage}%</span>
                    </div>
                    <div className="sm-attendance-row__meta">
                      <span>{a.present}/{a.total} classes</span>
                      <Badge variant={a.percentage >= 95 ? 'success' : a.percentage >= 90 ? 'warning' : 'error'}>{a.status}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      case 'activity':
        return (
          <div className="sm-profile-activity">
            <div className="sm-timeline">
              {studentTimeline.map((item) => {
                const Icon = timelineIconMap[item.icon] || Activity;
                return (
                  <div key={item.id} className="sm-timeline__item">
                    <div className={`sm-timeline__dot sm-timeline__dot--${item.type}`}>
                      <Icon size={12} strokeWidth={2} />
                    </div>
                    <div className="sm-timeline__content">
                      <p>{item.message}</p>
                      <span>{item.date}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <motion.div
      className="sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <PageHeader
        title="Student Management"
        subtitle="Comprehensive student records, enrollment status, and lifecycle management."
        action={
          <button className="sm-btn sm-btn--primary" onClick={() => setShowAddModal(true)}>
            <UserPlus size={18} strokeWidth={2} /> Add Student
          </button>
        }
      />

      <div className="sm-stats">
        {stats.map((s, i) => <StatsCard key={i} {...s} delay={i * 0.06} />)}
      </div>

      <FilterBar
        filters={filterDefs}
        searchTerm={searchTerm}
        onSearchChange={handleSearch}
        onFilterChange={handleFilterChange}
      />

      <EnterpriseTable
        columns={columns}
        data={pagedStudents}
        onRowClick={(row) => { setShowProfile(row); setProfileTab('overview'); }}
        emptyMessage="No students found matching your criteria."
      />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        totalItems={sortedStudents.length}
        pageSize={PAGE_SIZE}
      />

      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New Student"
        size="lg"
        footer={
          <>
            <button className="sm-btn sm-btn--outline" onClick={() => setShowAddModal(false)}>Cancel</button>
            <button className="sm-btn sm-btn--primary" onClick={handleAddStudent}>Add Student</button>
          </>
        }
      >
        <form className="sm-form" onSubmit={handleAddStudent}>
          <div className="sm-form__row">
            <div className="sm-form__field"><label>Full Name</label><input name="name" value={formData.name} onChange={handleFormChange} placeholder="e.g. Jane Doe" required /></div>
            <div className="sm-form__field"><label>Email Address</label><input name="email" type="email" value={formData.email} onChange={handleFormChange} placeholder="e.g. jane@example.com" required /></div>
          </div>
          <div className="sm-form__row">
            <div className="sm-form__field"><label>Phone Number</label><input name="phone" value={formData.phone} onChange={handleFormChange} placeholder="e.g. +1 555 123 4567" /></div>
            <div className="sm-form__field"><label>Institution</label><select name="institution" value={formData.institution} onChange={handleFormChange}>{institutions.map((inst) => <option key={inst.id} value={inst.name}>{inst.name}</option>)}</select></div>
          </div>
          <div className="sm-form__row">
            <div className="sm-form__field"><label>Department</label><input name="department" value={formData.department} onChange={handleFormChange} placeholder="e.g. Computer Science" /></div>
            <div className="sm-form__field"><label>Class / Program</label><input name="className" value={formData.className} onChange={handleFormChange} placeholder="e.g. Year 2" /></div>
          </div>
          <div className="sm-form__row">
            <div className="sm-form__field"><label>Section</label><input name="section" value={formData.section} onChange={handleFormChange} placeholder="e.g. A" /></div>
            <div className="sm-form__field"><label>Roll Number (auto-generated if empty)</label><input name="rollNumber" value={formData.rollNumber} onChange={handleFormChange} placeholder="Leave blank to auto-generate" /></div>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={!!showProfile}
        onClose={() => setShowProfile(null)}
        title="Student Profile"
        size="lg"
      >
        {showProfile && (
          <div className="sm-profile">
            <Tab tabs={STUDENT_TABS} activeTab={profileTab} onChange={setProfileTab} />
            <div className="sm-profile__content">
              {renderProfileTab()}
            </div>
          </div>
        )}
      </Modal>
    </motion.div>
  );
}

export default StudentManagement;
