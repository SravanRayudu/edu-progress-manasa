import { motion } from 'framer-motion';
import { FileText, Download, Users, BookOpen, Layers, BarChart3, Clock } from 'lucide-react';
import PageHeader from '../../../components/dashboard/PageHeader';
import StatsCard from '../../../components/dashboard/StatsCard';
import './AdminReports.css';

const fadeUp = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } },
};

const reports = [
  {
    id: 1,
    title: 'Student Enrollment Report',
    description: 'Complete breakdown of student registrations across all institutions with status distribution.',
    icon: Users,
    accent: 'violet',
    date: 'Jun 25, 2026',
    type: 'Enrollment',
  },
  {
    id: 2,
    title: 'Faculty Performance Review',
    description: 'Teacher ratings, course load analysis, and student feedback summaries.',
    icon: BookOpen,
    accent: 'blue',
    date: 'Jun 24, 2026',
    type: 'Faculty',
  },
  {
    id: 3,
    title: 'Institution Activity Summary',
    description: 'Usage analytics, active sessions, and engagement metrics per institution.',
    icon: Layers,
    accent: 'emerald',
    date: 'Jun 23, 2026',
    type: 'Activity',
  },
  {
    id: 4,
    title: 'Assignment Completion Report',
    description: 'Student submission rates, average scores, and pending assignment tracking.',
    icon: FileText,
    accent: 'orange',
    date: 'Jun 22, 2026',
    type: 'Academic',
  },
  {
    id: 5,
    title: 'Attendance Analytics',
    description: 'Daily and weekly attendance trends with absence pattern detection.',
    icon: BarChart3,
    accent: 'cyan',
    date: 'Jun 21, 2026',
    type: 'Attendance',
  },
  {
    id: 6,
    title: 'Platform Usage Report',
    description: 'Login frequency, feature adoption rates, and session duration analytics.',
    icon: Clock,
    accent: 'rose',
    date: 'Jun 20, 2026',
    type: 'Platform',
  },
];

function AdminReports() {
  const stats = [
    { label: 'Total Reports', value: reports.length, change: 'Generated reports', accent: 'violet', icon: FileText },
    { label: 'This Month', value: 12, change: '+3 from last month', accent: 'blue', icon: BarChart3 },
    { label: 'Downloads', value: 48, change: 'Total downloads', accent: 'emerald', icon: Download },
    { label: 'Scheduled', value: 4, change: 'Auto-generated', accent: 'orange', icon: Clock },
  ];

  return (
    <motion.div
      className="admin-reports"
      initial="hidden"
      animate="show"
      variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } }}
    >
      <motion.div variants={fadeUp}>
        <PageHeader
          title="Reports & Analytics"
          subtitle="Generate, view, and download comprehensive platform reports."
        />
      </motion.div>

      <motion.div className="reports-stats" variants={fadeUp}>
        {stats.map((stat, i) => (
          <StatsCard key={i} {...stat} delay={i * 0.05} />
        ))}
      </motion.div>

      <motion.div className="reports-grid" variants={fadeUp}>
        {reports.map((report, index) => (
          <motion.div
            key={report.id}
            className={`report-card report-card--${report.accent}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            whileHover={{ y: -4, scale: 1.01 }}
          >
            <div className="report-card__top">
              <div className={`report-card__icon report-card__icon--${report.accent}`}>
                <report.icon />
              </div>
              <span className={`report-card__type report-card__type--${report.accent}`}>{report.type}</span>
            </div>
            <h3>{report.title}</h3>
            <p>{report.description}</p>
            <div className="report-card__footer">
              <span className="report-card__date">{report.date}</span>
              <button type="button" className={`report-card__btn report-card__btn--${report.accent}`}>
                <Download /> Generate
              </button>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}

export default AdminReports;
