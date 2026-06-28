import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen, Filter, TrendingUp } from 'lucide-react';
import { studentResults } from '../../../data/mockData';
import PageHeader from '../../../components/dashboard/PageHeader';
import StatsCard from '../../../components/dashboard/StatsCard';
import './StudentResults.css';

const fadeUp = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } },
};

function StudentResults() {
  const [semesterFilter, setSemesterFilter] = useState('All');

  const filteredResults = studentResults.filter((r) => {
    return semesterFilter === 'All' || r.semester === parseInt(semesterFilter);
  });

  const totalCredits = filteredResults.reduce((a, r) => a + r.credits, 0);
  const weightedPoints = filteredResults.reduce((a, r) => a + r.points * r.credits, 0);
  const gpa = totalCredits > 0 ? (weightedPoints / totalCredits).toFixed(2) : '0.00';
  const semesters = [...new Set(studentResults.map((r) => r.semester))].sort();

  const gradeDistribution = {};
  filteredResults.forEach((r) => {
    gradeDistribution[r.grade] = (gradeDistribution[r.grade] || 0) + 1;
  });

  const stats = [
    { label: 'Semester GPA', value: gpa, change: '/ 4.0 Scale', accent: 'violet', icon: Award },
    { label: 'Total Credits', value: totalCredits, change: `${filteredResults.length} courses`, accent: 'blue', icon: BookOpen },
    { label: 'Highest Grade', value: 'A+', change: 'Achieved', accent: 'emerald', icon: TrendingUp },
    { label: 'Courses Completed', value: filteredResults.length, change: `${semesters.length} semesters`, accent: 'orange', icon: BookOpen },
  ];

  return (
    <motion.div
      className="student-results"
      initial="hidden"
      animate="show"
      variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } }}
    >
      <motion.div variants={fadeUp}>
        <PageHeader
          title="Academic Results & Transcripts"
          subtitle="View your grades, GPA, and academic performance across all enrolled institutions."
        />
      </motion.div>

      <motion.div className="results-stats" variants={fadeUp}>
        {stats.map((stat, i) => (
          <StatsCard key={i} {...stat} delay={i * 0.05} />
        ))}
      </motion.div>

      <motion.div className="results-gpa-banner" variants={fadeUp}>
        <div className="gpa-banner__left">
          <span>Current Semester GPA</span>
          <h2>{gpa}</h2>
        </div>
        <div className="gpa-banner__right">
          <div className="gpa-grade-badge">
            {gpa >= 3.7 ? 'Grade A' : gpa >= 3.3 ? 'Grade A-' : gpa >= 3.0 ? 'Grade B+' : 'Grade B'}
          </div>
        </div>
      </motion.div>

      <motion.div className="results-controls" variants={fadeUp}>
        <div className="filter-select">
          <Filter size={16} />
          <select value={semesterFilter} onChange={(e) => setSemesterFilter(e.target.value)}>
            <option value="All">All Semesters</option>
            {semesters.map((s) => (
              <option key={s} value={s}>Semester {s}</option>
            ))}
          </select>
        </div>
      </motion.div>

      <motion.div className="results-table-wrapper" variants={fadeUp}>
        <table className="results-table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Course</th>
              <th>Credits</th>
              <th>Grade</th>
              <th>Points</th>
              <th>Semester</th>
              <th>Institution</th>
            </tr>
          </thead>
          <tbody>
            {filteredResults.map((result, index) => (
              <motion.tr
                key={result.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: index * 0.03 }}
              >
                <td><span className="course-code">{result.code}</span></td>
                <td><strong>{result.course}</strong></td>
                <td>{result.credits}</td>
                <td><span className={`grade-badge grade-badge--${result.grade.startsWith('A') ? 'a' : 'b'}`}>{result.grade}</span></td>
                <td><strong>{result.points.toFixed(1)}</strong></td>
                <td>Sem {result.semester}</td>
                <td className="inst-cell-text">{result.institution}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </motion.div>
  );
}

export default StudentResults;
