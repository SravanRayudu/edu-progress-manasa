import { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  Users,
  CheckCircle,
  Activity,
} from 'lucide-react';
import PageHeader from '../../../components/dashboard/PageHeader';
import StatsCard from '../../../components/dashboard/StatsCard';
import { courses, departments, attendanceRecords, examResults } from '../../../data/enterpriseData';
import { institutions, monthlyStats, studentResults } from '../../../data/mockData';
import './AnalyticsDashboard.css';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
};

function AnalyticsDashboard() {
  const stats = [
    { icon: TrendingUp, label: 'Growth Rate', value: '24.8%', change: '+5.2% from last month', accent: 'violet' },
    { icon: Users, label: 'Active Users', value: '1,347', change: '+142 this week', accent: 'blue' },
    { icon: CheckCircle, label: 'Course Completion', value: '87.3%', change: '+2.1% improvement', accent: 'emerald' },
    { icon: Activity, label: 'Engagement Score', value: '9.2/10', change: 'Top 5% of platforms', accent: 'orange' },
  ];

  const maxStudents = Math.max(...monthlyStats.map((m) => m.students));

  const donutSegments = useMemo(() => {
    const total = institutions.reduce((sum, i) => sum + i.students, 0);
    let cumulative = 0;
    return institutions.map((inst) => {
      const pct = (inst.students / total) * 100;
      const segment = {
        name: inst.name,
        color: inst.color,
        percentage: pct.toFixed(1),
        offset: cumulative,
        students: inst.students,
      };
      cumulative += pct;
      return segment;
    });
  }, []);

  const attendanceTrends = useMemo(() => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    return months.map((month, i) => ({
      month,
      rate: 75 + Math.random() * 20,
    }));
  }, []);

  const maxAttendance = Math.max(...attendanceTrends.map((a) => a.rate));

  const gradeDistribution = useMemo(() => {
    const grades = { 'A+': 0, A: 0, 'A-': 0, 'B+': 0, B: 0, 'C+': 0, C: 0 };
    examResults.forEach((r) => {
      if (grades[r.grade] !== undefined) grades[r.grade]++;
    });
    return Object.entries(grades);
  }, []);

  const maxGrade = Math.max(...gradeDistribution.map(([, c]) => c), 1);

  const deptPerformance = useMemo(() => {
    return departments.slice(0, 6).map((d) => ({
      name: d.name,
      students: d.students,
      max: 500,
      score: ((d.students / 500) * 100).toFixed(0),
    }));
  }, []);

  const maxDeptStudents = Math.max(...deptPerformance.map((d) => d.students));

  const topCourses = useMemo(() => {
    return [...courses].sort((a, b) => b.enrolled - a.enrolled).slice(0, 5);
  }, []);

  return (
    <motion.div
      className="ad-page"
      variants={container}
      initial="hidden"
      animate="show"
    >
      <motion.div variants={fadeUp}>
        <PageHeader
          title="Platform Analytics"
          subtitle="Comprehensive insights into platform usage, engagement, and performance metrics."
        />
      </motion.div>

      <div className="ad-stats-grid">
        {stats.map((stat, i) => (
          <StatsCard key={i} {...stat} delay={i * 0.08} />
        ))}
      </div>

      <div className="ad-charts-grid">
        <motion.div className="ad-chart-panel" variants={fadeUp}>
          <div className="ad-chart-panel__header">
            <h4>Monthly Student Growth</h4>
            <span className="ad-chart-panel__badge">+158% YTD</span>
          </div>
          <div className="ad-bar-chart">
            {monthlyStats.map((m, i) => (
              <div key={m.month} className="ad-bar-chart__col">
                <span className="ad-bar-chart__value">{m.students}</span>
                <div className="ad-bar-chart__track">
                  <motion.div
                    className="ad-bar-chart__bar"
                    initial={{ height: 0 }}
                    animate={{ height: `${(m.students / maxStudents) * 100}%` }}
                    transition={{ duration: 0.7, delay: i * 0.08, ease: 'easeOut' }}
                  />
                </div>
                <span className="ad-bar-chart__label">{m.month}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div className="ad-chart-panel" variants={fadeUp}>
          <div className="ad-chart-panel__header">
            <h4>Institution Distribution</h4>
            <span className="ad-chart-panel__badge">{institutions.length} Institutions</span>
          </div>
          <div className="ad-donut-wrapper">
            <div className="ad-donut">
              <svg viewBox="0 0 100 100" className="ad-donut__svg">
                {donutSegments.map((seg, i) => {
                  const circumference = 2 * Math.PI * 35;
                  const dashArray = (seg.percentage / 100) * circumference;
                  const dashOffset = -((seg.offset / 100) * circumference);
                  return (
                    <motion.circle
                      key={i}
                      cx="50"
                      cy="50"
                      r="35"
                      fill="none"
                      stroke={seg.color}
                      strokeWidth="18"
                      strokeDasharray={`${dashArray} ${circumference - dashArray}`}
                      strokeDashoffset={dashOffset}
                      strokeLinecap="round"
                      transform="rotate(-90 50 50)"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.5, delay: i * 0.1 }}
                    />
                  );
                })}
                <text x="50" y="46" textAnchor="middle" className="ad-donut__center-label">
                  {institutions.reduce((s, i) => s + i.students, 0).toLocaleString()}
                </text>
                <text x="50" y="56" textAnchor="middle" className="ad-donut__center-sub">
                  Total Students
                </text>
              </svg>
            </div>
            <div className="ad-donut__legend">
              {donutSegments.map((seg, i) => (
                <div key={i} className="ad-donut__legend-item">
                  <span className="ad-donut__legend-dot" style={{ background: seg.color }} />
                  <span className="ad-donut__legend-name">{seg.name}</span>
                  <span className="ad-donut__legend-pct">{seg.percentage}%</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div className="ad-chart-panel" variants={fadeUp}>
          <div className="ad-chart-panel__header">
            <h4>Attendance Trends</h4>
            <span className="ad-chart-panel__badge">Avg 88.4%</span>
          </div>
          <div className="ad-line-chart">
            <svg viewBox="0 0 300 120" className="ad-line-chart__svg" preserveAspectRatio="none">
              <defs>
                <linearGradient id="ad-line-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="rgba(245, 158, 11, 0.25)" />
                  <stop offset="100%" stopColor="rgba(245, 158, 11, 0.02)" />
                </linearGradient>
              </defs>
              <motion.path
                d={`M ${attendanceTrends.map((a, i) => {
                  const x = (i / (attendanceTrends.length - 1)) * 280 + 10;
                  const y = 110 - ((a.rate - 70) / 30) * 100;
                  return `${x} ${y}`;
                }).join(' L ')}`}
                fill="none"
                stroke="#F59E0B"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
              />
              <motion.path
                d={`M ${attendanceTrends.map((a, i) => {
                  const x = (i / (attendanceTrends.length - 1)) * 280 + 10;
                  const y = 110 - ((a.rate - 70) / 30) * 100;
                  return `${x} ${y}`;
                }).join(' L ')} L 290 110 L 10 110 Z`}
                fill="url(#ad-line-grad)"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              />
              {attendanceTrends.map((a, i) => {
                const x = (i / (attendanceTrends.length - 1)) * 280 + 10;
                const y = 110 - ((a.rate - 70) / 30) * 100;
                return (
                  <motion.circle
                    key={i}
                    cx={x}
                    cy={y}
                    r="4"
                    fill="#F59E0B"
                    stroke="white"
                    strokeWidth="2"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3 + i * 0.1, duration: 0.3 }}
                  />
                );
              })}
            </svg>
            <div className="ad-line-chart__labels">
              {attendanceTrends.map((a) => (
                <span key={a.month}>{a.month}</span>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div className="ad-chart-panel" variants={fadeUp}>
          <div className="ad-chart-panel__header">
            <h4>Grade Distribution</h4>
            <span className="ad-chart-panel__badge">{examResults.length} Results</span>
          </div>
          <div className="ad-hbar-chart">
            {gradeDistribution.map(([grade, count], i) => (
              <div key={grade} className="ad-hbar-chart__row">
                <span className="ad-hbar-chart__label">{grade}</span>
                <div className="ad-hbar-chart__track">
                  <motion.div
                    className="ad-hbar-chart__bar"
                    initial={{ width: 0 }}
                    animate={{ width: `${(count / maxGrade) * 100}%` }}
                    transition={{ duration: 0.6, delay: i * 0.08 }}
                  />
                </div>
                <span className="ad-hbar-chart__count">{count}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div className="ad-chart-panel" variants={fadeUp}>
          <div className="ad-chart-panel__header">
            <h4>Department Performance</h4>
            <span className="ad-chart-panel__badge">6 Departments</span>
          </div>
          <div className="ad-comparison-bars">
            {deptPerformance.map((dept, i) => (
              <div key={dept.name} className="ad-comparison-bars__row">
                <span className="ad-comparison-bars__name">{dept.name}</span>
                <div className="ad-comparison-bars__track">
                  <motion.div
                    className="ad-comparison-bars__bar"
                    initial={{ width: 0 }}
                    animate={{ width: `${(dept.students / maxDeptStudents) * 100}%` }}
                    transition={{ duration: 0.7, delay: i * 0.08 }}
                  />
                </div>
                <span className="ad-comparison-bars__value">{dept.students}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div className="ad-chart-panel" variants={fadeUp}>
          <div className="ad-chart-panel__header">
            <h4>Top Courses</h4>
            <span className="ad-chart-panel__badge">By Enrollment</span>
          </div>
          <div className="ad-top-courses">
            {topCourses.map((course, i) => (
              <motion.div
                key={course.id}
                className="ad-top-course"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
              >
                <span className="ad-top-course__rank">#{i + 1}</span>
                <div className="ad-top-course__info">
                  <h5>{course.name}</h5>
                  <p>{course.code} - {course.department}</p>
                </div>
                <div className="ad-top-course__enrolled">
                  <strong>{course.enrolled}</strong>
                  <span>/{course.maxCapacity}</span>
                </div>
                <div className="ad-top-course__bar">
                  <motion.div
                    className="ad-top-course__bar-fill"
                    initial={{ width: 0 }}
                    animate={{ width: `${(course.enrolled / course.maxCapacity) * 100}%` }}
                    transition={{ duration: 0.6, delay: 0.3 + i * 0.08 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default AnalyticsDashboard;
