import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Users, BookOpen, Star, Calendar, Layers } from 'lucide-react';
import { institutions } from '../../../data/mockData';
import PageHeader from '../../../components/dashboard/PageHeader';
import StatsCard from '../../../components/dashboard/StatsCard';
import './AdminInstitutions.css';

const fadeUp = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } },
};

function AdminInstitutions() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredInstitutions = institutions.filter((inst) => {
    const matchesSearch =
      inst.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inst.location.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  const totalStudents = institutions.reduce((a, i) => a + i.students, 0);
  const totalTeachers = institutions.reduce((a, i) => a + i.teachers, 0);

  const stats = [
    { label: 'Total Institutions', value: institutions.length, change: 'All registered', accent: 'violet', icon: Layers },
    { label: 'Total Students', value: totalStudents.toLocaleString(), change: 'Across all campuses', accent: 'blue', icon: Users },
    { label: 'Total Teachers', value: totalTeachers, change: 'Faculty members', accent: 'emerald', icon: BookOpen },
    { label: 'Avg Rating', value: (institutions.reduce((a, i) => a + i.rating, 0) / institutions.length).toFixed(1), change: 'Student feedback', accent: 'orange', icon: Star },
  ];

  return (
    <motion.div
      className="admin-institutions"
      initial="hidden"
      animate="show"
      variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } }}
    >
      <motion.div variants={fadeUp}>
        <PageHeader
          title="Institutions Console"
          subtitle="View and manage all registered institutions, their departments, and campus details."
        />
      </motion.div>

      <motion.div className="inst-stats" variants={fadeUp}>
        {stats.map((stat, i) => (
          <StatsCard key={i} {...stat} delay={i * 0.05} />
        ))}
      </motion.div>

      <motion.div className="inst-controls" variants={fadeUp}>
        <div className="search-box">
          <Search />
          <input
            type="text"
            placeholder="Search institution name or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </motion.div>

      <motion.div className="inst-cards-grid" variants={fadeUp}>
        {filteredInstitutions.map((inst, index) => (
          <motion.div
            key={inst.id}
            className="inst-detail-card"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.06 }}
            whileHover={{ y: -6, scale: 1.01 }}
          >
            <div className="inst-detail-card__accent" style={{ background: inst.color }} />
            <div className="inst-detail-card__top">
              <div className="inst-detail-card__icon" style={{ background: `${inst.color}15`, color: inst.color }}>
                <BookOpen />
              </div>
              <span className={`status-pill status-pill--approved`}>{inst.status}</span>
            </div>
            <h3>{inst.name}</h3>
            <p className="inst-detail-card__location">
              <MapPin /> {inst.location}
            </p>
            <div className="inst-detail-card__stats">
              <div>
                <Users />
                <span>{inst.students.toLocaleString()} Students</span>
              </div>
              <div>
                <BookOpen />
                <span>{inst.teachers} Teachers</span>
              </div>
              <div>
                <Layers />
                <span>{inst.departments} Depts</span>
              </div>
            </div>
            <div className="inst-detail-card__footer">
              <div className="inst-detail-card__rating">
                <Star /> {inst.rating}
              </div>
              <span className="inst-detail-card__est">
                <Calendar /> Est. {inst.established}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}

export default AdminInstitutions;
