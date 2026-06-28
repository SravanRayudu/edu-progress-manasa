import { motion } from 'framer-motion';
import { TrendingUp, Users, BookOpen, BarChart3 } from 'lucide-react';
import { monthlyStats } from '../../../data/mockData';
import PageHeader from '../../../components/dashboard/PageHeader';
import StatsCard from '../../../components/dashboard/StatsCard';
import './AdminAnalytics.css';

const fadeUp = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } },
};

function AdminAnalytics() {
  const stats = [
    { label: 'Growth Rate', value: '24.5%', change: '+5.2% from last month', accent: 'emerald', icon: TrendingUp },
    { label: 'Active Users', value: '1,847', change: 'Last 30 days', accent: 'violet', icon: Users },
    { label: 'Course Completion', value: '78%', change: 'Average rate', accent: 'blue', icon: BookOpen },
    { label: 'Engagement Score', value: '8.6/10', change: 'Platform health', accent: 'orange', icon: BarChart3 },
  ];

  const maxStudents = Math.max(...monthlyStats.map(s => s.students));
  const barHeight = 120;

  return (
    <motion.div
      className="admin-analytics"
      initial="hidden"
      animate="show"
      variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } }}
    >
      <motion.div variants={fadeUp}>
        <PageHeader
          title="Platform Analytics"
          subtitle="Monitor growth trends, user engagement, and platform performance metrics."
        />
      </motion.div>

      <motion.div className="analytics-stats" variants={fadeUp}>
        {stats.map((stat, i) => (
          <StatsCard key={i} {...stat} delay={i * 0.05} />
        ))}
      </motion.div>

      <div className="analytics-grid">
        <motion.div className="analytics-chart-panel" variants={fadeUp}>
          <div className="ds-panel__header">
            <div>
              <p className="ds-panel__eyebrow">Growth Trends</p>
              <h3>Monthly Registration Overview</h3>
            </div>
          </div>
          <div className="analytics-bar-chart">
            {monthlyStats.map((stat, i) => (
              <div key={stat.month} className="bar-item">
                <div className="bar-container" style={{ height: `${barHeight}px` }}>
                  <motion.div
                    className="bar-fill"
                    initial={{ height: 0 }}
                    animate={{ height: `${(stat.students / maxStudents) * barHeight}px` }}
                    transition={{ duration: 0.6, delay: i * 0.08, ease: 'easeOut' }}
                  />
                </div>
                <span className="bar-label">{stat.month}</span>
                <span className="bar-value">{stat.students}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div className="analytics-side-panel" variants={fadeUp}>
          <div className="ds-panel__header">
            <div>
              <p className="ds-panel__eyebrow">Distribution</p>
              <h3>Institution Breakdown</h3>
            </div>
          </div>
          <div className="analytics-donut">
            <svg viewBox="0 0 200 200" className="donut-chart">
              <circle cx="100" cy="100" r="70" fill="none" stroke="#e2e8f0" strokeWidth="20" />
              <circle cx="100" cy="100" r="70" fill="none" stroke="#F59E0B" strokeWidth="20"
                strokeDasharray="132 308" strokeDashoffset="0" transform="rotate(-90 100 100)" />
              <circle cx="100" cy="100" r="70" fill="none" stroke="#2563eb" strokeWidth="20"
                strokeDasharray="88 352" strokeDashoffset="-132" transform="rotate(-90 100 100)" />
              <circle cx="100" cy="100" r="70" fill="none" stroke="#059669" strokeWidth="20"
                strokeDasharray="66 374" strokeDashoffset="-220" transform="rotate(-90 100 100)" />
              <circle cx="100" cy="100" r="70" fill="none" stroke="#f97316" strokeWidth="20"
                strokeDasharray="44 396" strokeDashoffset="-286" transform="rotate(-90 100 100)" />
              <circle cx="100" cy="100" r="70" fill="none" stroke="#0891b2" strokeWidth="20"
                strokeDasharray="110 330" strokeDashoffset="-330" transform="rotate(-90 100 100)" />
            </svg>
            <div className="donut-center">
              <span className="donut-center__value">5</span>
              <span className="donut-center__label">Institutions</span>
            </div>
          </div>
          <div className="analytics-legend">
            <div className="legend-item"><span className="legend-dot" style={{ background: '#F59E0B' }} /> ABC University</div>
            <div className="legend-item"><span className="legend-dot" style={{ background: '#2563eb' }} /> XYZ Training</div>
            <div className="legend-item"><span className="legend-dot" style={{ background: '#059669' }} /> Global Tech</div>
            <div className="legend-item"><span className="legend-dot" style={{ background: '#f97316' }} /> Pacific Arts</div>
            <div className="legend-item"><span className="legend-dot" style={{ background: '#0891b2' }} /> Midwest State</div>
          </div>
        </motion.div>
      </div>

      <motion.div className="analytics-metrics-grid" variants={fadeUp}>
        <div className="ds-panel__header">
          <div>
            <p className="ds-panel__eyebrow">Performance Metrics</p>
            <h3>Key Indicators</h3>
          </div>
        </div>
        <div className="metrics-bars">
          {[
            { label: 'Student Satisfaction', value: 92, color: '#F59E0B' },
            { label: 'Teacher Engagement', value: 88, color: '#2563eb' },
            { label: 'Assignment Submission Rate', value: 76, color: '#059669' },
            { label: 'Platform Uptime', value: 99, color: '#f97316' },
            { label: 'Response Time', value: 85, color: '#0891b2' },
          ].map((metric, i) => (
            <div key={i} className="metric-bar-item">
              <div className="metric-bar-header">
                <span>{metric.label}</span>
                <strong>{metric.value}%</strong>
              </div>
              <div className="metric-bar-track">
                <motion.div
                  className="metric-bar-fill"
                  style={{ background: metric.color }}
                  initial={{ width: 0 }}
                  animate={{ width: `${metric.value}%` }}
                  transition={{ duration: 0.8, delay: i * 0.1, ease: 'easeOut' }}
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default AdminAnalytics;
