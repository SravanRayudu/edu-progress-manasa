import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, Clock, AlertCircle, Search, Filter, Calendar, BarChart3, List, Users } from 'lucide-react';
import { attendanceRecords, courses } from '../../../data/enterpriseData';
import PageHeader from '../../../components/dashboard/PageHeader';
import StatsCard from '../../../components/dashboard/StatsCard';
import Tab from '../../../components/ui/enterprise/Tab';
import Badge from '../../../components/ui/enterprise/Badge';
import FilterBar from '../../../components/ui/enterprise/FilterBar';
import './AttendanceManagement.css';

const fadeUp = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } },
};

const tabs = [
  { id: 'today', label: "Today's Attendance", icon: CheckCircle },
  { id: 'weekly', label: 'Weekly', icon: BarChart3 },
  { id: 'monthly', label: 'Monthly', icon: Calendar },
  { id: 'history', label: 'History', icon: List },
  { id: 'calendar', label: 'Calendar', icon: Calendar },
];

const todayStr = '2026-06-24';

const weeklyData = [
  { day: 'Mon', present: 85, absent: 10, late: 5 },
  { day: 'Tue', present: 90, absent: 7, late: 3 },
  { day: 'Wed', present: 78, absent: 15, late: 7 },
  { day: 'Thu', present: 92, absent: 5, late: 3 },
  { day: 'Fri', present: 88, absent: 8, late: 4 },
];

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year, month) {
  return new Date(year, month, 1).getDay();
}

function AttendanceManagement() {
  const [activeTab, setActiveTab] = useState('today');
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({});
  const [calendarMonth, setCalendarMonth] = useState(5);
  const [calendarYear, setCalendarYear] = useState(2026);

  const todayRecords = attendanceRecords.filter(r => r.date === todayStr);
  const presentToday = todayRecords.filter(r => r.status === 'Present').length;
  const absentToday = todayRecords.filter(r => r.status === 'Absent').length;
  const lateToday = todayRecords.filter(r => r.status === 'Late').length;
  const overallPct = attendanceRecords.length > 0
    ? Math.round((attendanceRecords.filter(r => r.status === 'Present').length / attendanceRecords.length) * 100)
    : 0;

  const stats = [
    { label: 'Overall %', value: `${overallPct}%`, change: 'All records', accent: 'violet', icon: BarChart3 },
    { label: 'Present Today', value: presentToday, change: `${todayStr}`, accent: 'emerald', icon: CheckCircle },
    { label: 'Absent Today', value: absentToday, change: 'Need follow-up', accent: 'orange', icon: XCircle },
    { label: 'Late Today', value: lateToday, change: 'Excused/Unexcused', accent: 'blue', icon: Clock },
  ];

  const courseList = useMemo(() => {
    const map = {};
    attendanceRecords.forEach(r => {
      if (!map[r.course]) map[r.course] = { present: 0, absent: 0, late: 0, leave: 0, total: 0 };
      map[r.course].total++;
      if (r.status === 'Present') map[r.course].present++;
      else if (r.status === 'Absent') map[r.course].absent++;
      else if (r.status === 'Late') map[r.course].late++;
      else if (r.status === 'Leave') map[r.course].leave++;
    });
    return Object.entries(map).map(([code, data]) => ({ code, ...data }));
  }, []);

  const monthlyRecords = useMemo(() => {
    return attendanceRecords.filter(r => {
      const matchesSearch = r.student.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.course.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = !filters.status || r.status === filters.status;
      const matchesCourse = !filters.course || r.course === filters.course;
      return matchesSearch && matchesStatus && matchesCourse;
    });
  }, [searchTerm, filters]);

  const historyRecords = useMemo(() => {
    return attendanceRecords.filter(r => {
      const matchesSearch = r.student.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.course.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = !filters.status || r.status === filters.status;
      return matchesSearch && matchesStatus;
    });
  }, [searchTerm, filters]);

  const statusFilters = [
    { key: 'status', label: 'Status', options: [
      { value: 'Present', label: 'Present' },
      { value: 'Absent', label: 'Absent' },
      { value: 'Late', label: 'Late' },
      { value: 'Leave', label: 'Leave' },
    ]},
  ];

  const calendarFilters = [
    ...statusFilters,
    { key: 'course', label: 'Course', options: [...new Set(attendanceRecords.map(r => r.course))].map(c => ({ value: c, label: c })) },
  ];

  const daysInMonth = getDaysInMonth(calendarYear, calendarMonth);
  const firstDay = getFirstDayOfMonth(calendarYear, calendarMonth);
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  const calendarDays = [];
  for (let i = 0; i < firstDay; i++) calendarDays.push(null);
  for (let d = 1; d <= daysInMonth; d++) calendarDays.push(d);

  const getAttendanceForDay = (day) => {
    if (!day) return [];
    const dateStr = `${calendarYear}-${String(calendarMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return attendanceRecords.filter(r => r.date === dateStr);
  };

  const getDayStatusColor = (day) => {
    const records = getAttendanceForDay(day);
    if (records.length === 0) return '';
    const present = records.filter(r => r.status === 'Present').length;
    const ratio = present / records.length;
    if (ratio >= 0.8) return 'calendar-day--good';
    if (ratio >= 0.5) return 'calendar-day--warning';
    return 'calendar-day--poor';
  };

  return (
    <motion.div
      className="attendance-page"
      initial="hidden"
      animate="show"
      variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } }}
    >
      <motion.div variants={fadeUp}>
        <PageHeader
          title="Attendance Management"
          subtitle="Track, manage, and analyze student attendance across all courses."
        />
      </motion.div>

      <motion.div className="attendance-stats" variants={fadeUp}>
        {stats.map((stat, i) => (
          <StatsCard key={i} {...stat} delay={i * 0.05} />
        ))}
      </motion.div>

      <motion.div variants={fadeUp}>
        <Tab tabs={tabs} activeTab={activeTab} onChange={(id) => { setActiveTab(id); setSearchTerm(''); setFilters({}); }} />
      </motion.div>

      {activeTab !== 'today' && activeTab !== 'calendar' && (
        <motion.div className="attendance-toolbar" variants={fadeUp}>
          <FilterBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            filters={activeTab === 'history' ? statusFilters : statusFilters}
            onFilterChange={setFilters}
            onClear={() => { setSearchTerm(''); setFilters({}); }}
          />
        </motion.div>
      )}

      <motion.div className="attendance-content" variants={fadeUp}>
        {activeTab === 'today' && (
          <div className="attendance-today">
            {courseList.length === 0 ? (
              <p className="attendance-empty">No attendance records for today.</p>
            ) : (
              courseList.map((course, i) => (
                <motion.div
                  key={course.code}
                  className="attendance-course-card"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <div className="attendance-course-card__header">
                    <h3>{course.code}</h3>
                    <span className="attendance-date">{todayStr}</span>
                  </div>
                  <div className="attendance-course-card__counts">
                    <div className="count-item count-item--present">
                      <CheckCircle size={20} strokeWidth={2} />
                      <span className="count-value">{course.present}</span>
                      <span className="count-label">Present</span>
                    </div>
                    <div className="count-item count-item--absent">
                      <XCircle size={20} strokeWidth={2} />
                      <span className="count-value">{course.absent}</span>
                      <span className="count-label">Absent</span>
                    </div>
                    <div className="count-item count-item--late">
                      <Clock size={20} strokeWidth={2} />
                      <span className="count-value">{course.late}</span>
                      <span className="count-label">Late</span>
                    </div>
                    <div className="count-item count-item--leave">
                      <AlertCircle size={20} strokeWidth={2} />
                      <span className="count-value">{course.leave}</span>
                      <span className="count-label">Leave</span>
                    </div>
                  </div>
                  <div className="attendance-course-card__actions">
                    <button className="att-btn att-btn--present">
                      <CheckCircle size={16} strokeWidth={2} /> Mark Present
                    </button>
                    <button className="att-btn att-btn--absent">
                      <XCircle size={16} strokeWidth={2} /> Mark Absent
                    </button>
                    <button className="att-btn att-btn--late">
                      <Clock size={16} strokeWidth={2} /> Mark Late
                    </button>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        )}

        {activeTab === 'weekly' && (
          <div className="attendance-weekly">
            <h3 className="section-title">Weekly Attendance Rates</h3>
            <div className="weekly-chart">
              {weeklyData.map((day, i) => (
                <motion.div
                  key={day.day}
                  className="weekly-bar-group"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="weekly-bars">
                    <div className="weekly-bar weekly-bar--present" style={{ height: `${day.present * 2}px` }}>
                      <span className="bar-tooltip">{day.present}%</span>
                    </div>
                    <div className="weekly-bar weekly-bar--absent" style={{ height: `${day.absent * 2}px` }}>
                      <span className="bar-tooltip">{day.absent}%</span>
                    </div>
                    <div className="weekly-bar weekly-bar--late" style={{ height: `${day.late * 2}px` }}>
                      <span className="bar-tooltip">{day.late}%</span>
                    </div>
                  </div>
                  <span className="weekly-day-label">{day.day}</span>
                </motion.div>
              ))}
            </div>
            <div className="weekly-legend">
              <span className="legend-item"><span className="legend-dot legend-dot--present" /> Present</span>
              <span className="legend-item"><span className="legend-dot legend-dot--absent" /> Absent</span>
              <span className="legend-item"><span className="legend-dot legend-dot--late" /> Late</span>
            </div>
          </div>
        )}

        {activeTab === 'monthly' && (
          <div className="attendance-table-wrap">
            <table className="attendance-table">
              <thead>
                <tr><th>Date</th><th>Course</th><th>Present</th><th>Absent</th><th>Late</th><th>Leave</th></tr>
              </thead>
              <tbody>
                {monthlyRecords.length === 0 ? (
                  <tr><td colSpan={6} className="attendance-empty">No records found.</td></tr>
                ) : (
                  monthlyRecords.map((r, i) => (
                    <motion.tr key={r.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.02 }}>
                      <td>{r.date}</td>
                      <td><Badge variant="info" size="sm">{r.course}</Badge></td>
                      <td>{r.status === 'Present' ? '1' : '0'}</td>
                      <td>{r.status === 'Absent' ? '1' : '0'}</td>
                      <td>{r.status === 'Late' ? '1' : '0'}</td>
                      <td>{r.status === 'Leave' ? '1' : '0'}</td>
                    </motion.tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'history' && (
          <div className="attendance-table-wrap">
            <table className="attendance-table">
              <thead>
                <tr><th>Student</th><th>Course</th><th>Date</th><th>Status</th><th>Time In</th><th>Time Out</th><th>Remarks</th></tr>
              </thead>
              <tbody>
                {historyRecords.length === 0 ? (
                  <tr><td colSpan={7} className="attendance-empty">No records found.</td></tr>
                ) : (
                  historyRecords.map((r, i) => (
                    <motion.tr key={r.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.02 }}>
                      <td>{r.student}</td>
                      <td><Badge variant="info" size="sm">{r.course}</Badge></td>
                      <td>{r.date}</td>
                      <td>
                        <Badge
                          variant={r.status === 'Present' ? 'success' : r.status === 'Absent' ? 'danger' : r.status === 'Late' ? 'warning' : 'neutral'}
                          size="sm"
                          dot
                        >
                          {r.status}
                        </Badge>
                      </td>
                      <td>{r.timeIn || '-'}</td>
                      <td>{r.timeOut || '-'}</td>
                      <td>{r.remarks || '-'}</td>
                    </motion.tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'calendar' && (
          <div className="attendance-calendar">
            <div className="calendar-header">
              <button className="calendar-nav" onClick={() => {
                if (calendarMonth === 0) { setCalendarMonth(11); setCalendarYear(y => y - 1); }
                else setCalendarMonth(m => m - 1);
              }}>{'\u2190'}</button>
              <h3>{monthNames[calendarMonth]} {calendarYear}</h3>
              <button className="calendar-nav" onClick={() => {
                if (calendarMonth === 11) { setCalendarMonth(0); setCalendarYear(y => y + 1); }
                else setCalendarMonth(m => m + 1);
              }}>{'\u2192'}</button>
            </div>
            <div className="calendar-grid">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                <div key={d} className="calendar-weekday">{d}</div>
              ))}
              {calendarDays.map((day, i) => {
                const records = getAttendanceForDay(day);
                const statusColor = getDayStatusColor(day);
                return (
                  <div
                    key={i}
                    className={`calendar-day ${day ? 'calendar-day--active' : ''} ${statusColor}`}
                  >
                    {day && (
                      <>
                        <span className="calendar-day__num">{day}</span>
                        {records.length > 0 && (
                          <span className="calendar-day__count">{records.length} rec</span>
                        )}
                      </>
                    )}
                  </div>
                );
              })}
            </div>
            <div className="calendar-legend">
              <span className="legend-item"><span className="legend-dot legend-dot--good" /> Good (&ge;80%)</span>
              <span className="legend-item"><span className="legend-dot legend-dot--warning" /> Warning (50-80%)</span>
              <span className="legend-item"><span className="legend-dot legend-dot--poor" /> Poor (&lt;50%)</span>
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

export default AttendanceManagement;
