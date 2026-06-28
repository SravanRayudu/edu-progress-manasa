import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users, UserPlus, Search, Eye, Pencil, Trash2,
  Mail, Phone, BookOpen, Calendar, Star, Clock,
  Activity, User, MapPin, Award, CheckCircle,
} from 'lucide-react';
import { teachers as mockTeachers, classes as mockClasses, institutions } from '../../../data/mockData';
import { teacherTimetable } from '../../../data/enterpriseData';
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
import './TeacherManagement.css';

const PAGE_SIZE = 8;

const TEACHER_TABS = [
  { id: 'overview', label: 'Overview', icon: User },
  { id: 'classes', label: 'Classes', icon: BookOpen },
  { id: 'schedule', label: 'Schedule', icon: Calendar },
  { id: 'activity', label: 'Activity', icon: Activity },
];

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

const ACTIVITIES = [
  { id: 1, type: 'class', message: 'Completed lecture on Data Structures \u2014 CS-301', time: '2 hours ago', icon: BookOpen },
  { id: 2, type: 'grade', message: 'Submitted midterm grades for CS-303', time: '5 hours ago', icon: Award },
  { id: 3, type: 'meeting', message: 'Attended faculty development workshop', time: 'Yesterday', icon: Users },
  { id: 4, type: 'update', message: 'Updated course syllabus for Operating Systems', time: '2 days ago', icon: Pencil },
  { id: 5, type: 'announcement', message: 'Published exam schedule for Semester 2', time: '3 days ago', icon: Activity },
];

const INITIAL_TEACHER_FORM = {
  name: '', email: '', phone: '', subject: '', department: '',
  institution: 'ABC University', experience: '',
};

function TeacherManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showProfile, setShowProfile] = useState(null);
  const [profileTab, setProfileTab] = useState('overview');
  const [formData, setFormData] = useState(INITIAL_TEACHER_FORM);

  const allTeachers = useMemo(() => mockTeachers.map((t) => ({
    ...t,
    experienceYears: parseInt(t.experience, 10) || 0,
  })), []);

  const stats = useMemo(() => {
    const total = allTeachers.length;
    const active = allTeachers.filter((t) => t.status === 'Active').length;
    const onLeave = allTeachers.filter((t) => t.status === 'On Leave').length;
    const avgRating = total ? (allTeachers.reduce((a, t) => a + t.rating, 0) / total).toFixed(1) : '0.0';
    return [
      { icon: Users, label: 'Total Teachers', value: total, change: 'All institutions', accent: 'violet' },
      { icon: CheckCircle, label: 'Active', value: active, change: 'Currently teaching', accent: 'emerald' },
      { icon: Clock, label: 'On Leave', value: onLeave, change: 'Currently unavailable', accent: 'orange' },
      { icon: Star, label: 'Avg Rating', value: avgRating, change: 'Student reviews', accent: 'blue' },
    ];
  }, [allTeachers]);

  const uniqueInstitutions = useMemo(() => [...new Set(allTeachers.map((t) => t.institution))], [allTeachers]);
  const uniqueDepartments = useMemo(() => [...new Set(allTeachers.map((t) => t.department))], [allTeachers]);

  const filterDefs = [
    {
      key: 'status', label: 'All Status',
      options: [
        { value: 'Active', label: 'Active' },
        { value: 'On Leave', label: 'On Leave' },
      ],
    },
    {
      key: 'institution', label: 'All Institutions',
      options: uniqueInstitutions.map((i) => ({ value: i, label: i })),
    },
    {
      key: 'department', label: 'All Departments',
      options: uniqueDepartments.map((d) => ({ value: d, label: d })),
    },
  ];

  const filteredTeachers = useMemo(() => {
    return allTeachers.filter((t) => {
      const term = searchTerm.toLowerCase();
      const matchSearch = !term || t.name.toLowerCase().includes(term) || t.email.toLowerCase().includes(term) || t.subject.toLowerCase().includes(term) || t.department.toLowerCase().includes(term);
      const matchStatus = !filters.status || t.status === filters.status;
      const matchInst = !filters.institution || t.institution === filters.institution;
      const matchDept = !filters.department || t.department === filters.department;
      return matchSearch && matchStatus && matchInst && matchDept;
    });
  }, [allTeachers, searchTerm, filters]);

  const totalPages = Math.ceil(filteredTeachers.length / PAGE_SIZE);
  const pagedTeachers = filteredTeachers.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const handleFilterChange = (f) => { setFilters(f); setCurrentPage(1); };
  const handleSearch = (v) => { setSearchTerm(v); setCurrentPage(1); };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
  };

  const handleAddTeacher = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    mockTeachers.push({
      id: mockTeachers.length + 1,
      name: formData.name,
      email: formData.email,
      subject: formData.subject,
      department: formData.department,
      institution: formData.institution,
      experience: formData.experience ? `${formData.experience} years` : '0 years',
      status: 'Active',
      rating: 0,
      students: 0,
    });
    setFormData(INITIAL_TEACHER_FORM);
    setShowAddModal(false);
  };

  const getAssignedClasses = (teacherName) => {
    return mockClasses.filter((c) => c.teacher === teacherName);
  };

  const getTeacherSchedule = (teacherName) => {
    return teacherTimetable.filter(() => true);
  };

  const columns = [
    {
      key: 'name', label: 'Name', sortable: true,
      render: (_, row) => (
        <div className="tm-teacher-cell">
          <Avatar name={row.name} size="sm" />
          <div>
            <strong>{row.name}</strong>
            <span className="tm-teacher-cell__email">{row.email}</span>
          </div>
        </div>
      ),
    },
    { key: 'email', label: 'Email', sortable: true, render: (v) => <span className="tm-email-text">{v}</span> },
    {
      key: 'subject', label: 'Subject', sortable: true,
      render: (v) => <span className="tm-subject-badge">{v}</span>,
    },
    { key: 'institution', label: 'Institution', sortable: true },
    {
      key: 'experience', label: 'Experience', sortable: true,
      render: (v) => <span className="tm-exp-text">{v}</span>,
    },
    {
      key: 'rating', label: 'Rating', sortable: true,
      render: (v) => (
        <div className="tm-rating-cell">
          <Star size={14} strokeWidth={2} className="tm-rating-star" />
          <span>{v}</span>
        </div>
      ),
    },
    {
      key: 'status', label: 'Status', sortable: true,
      render: (v) => <Badge variant={v === 'Active' ? 'success' : 'warning'} dot>{v}</Badge>,
    },
    {
      key: 'actions', label: 'Actions',
      render: (_, row) => (
        <div className="tm-actions">
          <button className="tm-action-btn" title="View Profile" onClick={(e) => { e.stopPropagation(); setShowProfile(row); setProfileTab('overview'); }}>
            <Eye size={15} strokeWidth={2} />
          </button>
          <button className="tm-action-btn" title="Edit" onClick={(e) => e.stopPropagation()}>
            <Pencil size={15} strokeWidth={2} />
          </button>
        </div>
      ),
    },
  ];

  const renderProfileTab = () => {
    if (!showProfile) return null;
    const assignedClasses = getAssignedClasses(showProfile.name);

    switch (profileTab) {
      case 'overview':
        return (
          <div className="tm-profile-overview">
            <div className="tm-profile-hero">
              <Avatar name={showProfile.name} size="xl" />
              <div>
                <h3>{showProfile.name}</h3>
                <p>{showProfile.email}</p>
                <Badge variant={showProfile.status === 'Active' ? 'success' : 'warning'} dot>{showProfile.status}</Badge>
              </div>
            </div>
            <div className="tm-profile-stats-row">
              <div className="tm-stat-mini"><BookOpen size={18} strokeWidth={2} /><div><span>Subject</span><strong>{showProfile.subject}</strong></div></div>
              <div className="tm-stat-mini"><Users size={18} strokeWidth={2} /><div><span>Students</span><strong>{showProfile.students}</strong></div></div>
              <div className="tm-stat-mini"><Star size={18} strokeWidth={2} /><div><span>Rating</span><strong>{showProfile.rating}/5.0</strong></div></div>
              <div className="tm-stat-mini"><Clock size={18} strokeWidth={2} /><div><span>Experience</span><strong>{showProfile.experience}</strong></div></div>
            </div>
            <div className="tm-profile-grid">
              <div className="tm-profile-card"><MapPin size={16} strokeWidth={2} /><span>Institution</span><strong>{showProfile.institution}</strong></div>
              <div className="tm-profile-card"><BookOpen size={16} strokeWidth={2} /><span>Department</span><strong>{showProfile.department}</strong></div>
              <div className="tm-profile-card"><Phone size={16} strokeWidth={2} /><span>Email</span><strong>{showProfile.email}</strong></div>
            </div>
          </div>
        );
      case 'classes':
        return (
          <div className="tm-profile-classes">
            {assignedClasses.length === 0 ? (
              <EmptyState icon={BookOpen} title="No Assigned Classes" description="This teacher has no class assignments yet." />
            ) : (
              <div className="tm-classes-list">
                {assignedClasses.map((c) => (
                  <div key={c.id} className="tm-class-card">
                    <div className="tm-class-card__header">
                      <h4>{c.name}</h4>
                      <Badge variant={c.status === 'Active' ? 'success' : 'neutral'}>{c.status}</Badge>
                    </div>
                    <div className="tm-class-card__details">
                      <span><MapPin size={14} strokeWidth={2} /> {c.institution}</span>
                      <span>Section {c.section}</span>
                      <span>{c.students} students</span>
                      <span>{c.schedule}</span>
                      <span>Semester {c.semester}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      case 'schedule':
        return (
          <div className="tm-profile-schedule">
            <div className="tm-timetable">
              <div className="tm-timetable__header">
                <div className="tm-timetable__corner">Time</div>
                {DAYS.map((d) => (
                  <div key={d} className="tm-timetable__day-header">{d}</div>
                ))}
              </div>
              {['09:00 - 10:30', '10:00 - 12:00', '11:00 - 12:30', '14:00 - 15:30'].map((timeSlot) => (
                <div key={timeSlot} className="tm-timetable__row">
                  <div className="tm-timetable__time">{timeSlot}</div>
                  {DAYS.map((day) => {
                    const entry = getTeacherSchedule(showProfile.name).find(
                      (e) => e.day === day && e.time === timeSlot
                    );
                    return (
                      <div key={day} className={`tm-timetable__cell ${entry ? 'tm-timetable__cell--filled' : ''}`}>
                        {entry && (
                          <div className={`tm-timetable__entry tm-timetable__entry--${entry.type.toLowerCase()}`}>
                            <strong>{entry.subject}</strong>
                            <span>{entry.course}</span>
                            <span>{entry.room}</span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        );
      case 'activity':
        return (
          <div className="tm-profile-activity">
            <div className="tm-activity-list">
              {ACTIVITIES.map((a) => {
                const Icon = a.icon;
                return (
                  <div key={a.id} className="tm-activity-item">
                    <div className="tm-activity-icon">
                      <Icon size={16} strokeWidth={2} />
                    </div>
                    <div className="tm-activity-content">
                      <p>{a.message}</p>
                      <span>{a.time}</span>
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
      className="tm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <PageHeader
        title="Teacher Management"
        subtitle="Manage faculty records, assignments, schedules, and credentials across all institutions."
        action={
          <button className="tm-btn tm-btn--primary" onClick={() => setShowAddModal(true)}>
            <UserPlus size={18} strokeWidth={2} /> Add Teacher
          </button>
        }
      />

      <div className="tm-stats">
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
        data={pagedTeachers}
        onRowClick={(row) => { setShowProfile(row); setProfileTab('overview'); }}
        emptyMessage="No teachers found matching your criteria."
      />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        totalItems={filteredTeachers.length}
        pageSize={PAGE_SIZE}
      />

      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New Teacher"
        size="lg"
        footer={
          <>
            <button className="tm-btn tm-btn--outline" onClick={() => setShowAddModal(false)}>Cancel</button>
            <button className="tm-btn tm-btn--primary" onClick={handleAddTeacher}>Add Teacher</button>
          </>
        }
      >
        <form className="tm-form" onSubmit={handleAddTeacher}>
          <div className="tm-form__row">
            <div className="tm-form__field"><label>Full Name</label><input name="name" value={formData.name} onChange={handleFormChange} placeholder="e.g. Dr. Alan Turing" required /></div>
            <div className="tm-form__field"><label>Email Address</label><input name="email" type="email" value={formData.email} onChange={handleFormChange} placeholder="e.g. alan@university.edu" required /></div>
          </div>
          <div className="tm-form__row">
            <div className="tm-form__field"><label>Phone Number</label><input name="phone" value={formData.phone} onChange={handleFormChange} placeholder="e.g. +1 555 987 6543" /></div>
            <div className="tm-form__field"><label>Subject / Specialization</label><input name="subject" value={formData.subject} onChange={handleFormChange} placeholder="e.g. Computer Science" /></div>
          </div>
          <div className="tm-form__row">
            <div className="tm-form__field"><label>Department</label><input name="department" value={formData.department} onChange={handleFormChange} placeholder="e.g. Engineering" /></div>
            <div className="tm-form__field"><label>Institution</label><select name="institution" value={formData.institution} onChange={handleFormChange}>{institutions.map((inst) => <option key={inst.id} value={inst.name}>{inst.name}</option>)}</select></div>
          </div>
          <div className="tm-form__row">
            <div className="tm-form__field"><label>Years of Experience</label><input name="experience" type="number" min="0" value={formData.experience} onChange={handleFormChange} placeholder="e.g. 10" /></div>
            <div className="tm-form__field" />
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={!!showProfile}
        onClose={() => setShowProfile(null)}
        title="Teacher Profile"
        size="lg"
      >
        {showProfile && (
          <div className="tm-profile">
            <Tab tabs={TEACHER_TABS} activeTab={profileTab} onChange={setProfileTab} />
            <div className="tm-profile__content">
              {renderProfileTab()}
            </div>
          </div>
        )}
      </Modal>
    </motion.div>
  );
}

export default TeacherManagement;
