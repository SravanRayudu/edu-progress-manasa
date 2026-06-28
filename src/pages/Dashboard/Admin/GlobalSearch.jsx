import { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, User, Book, Layers, Grid,
  FileText, Clock, X, ArrowRight, ArrowUp,
  ArrowDown, CornerDownLeft
} from 'lucide-react';
import PageHeader from '../../../components/dashboard/PageHeader';
import { institutions, teachers, classes } from '../../../data/mockData';
import { courses, subjects, departments, exams, examResults, attendanceRecords, announcementsFull } from '../../../data/enterpriseData';
import './GlobalSearch.css';

const fadeUp = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } },
};

const categories = [
  { id: 'students', label: 'Students', icon: User, color: 'violet' },
  { id: 'teachers', label: 'Teachers', icon: User, color: 'blue' },
  { id: 'courses', label: 'Courses', icon: Book, color: 'emerald' },
  { id: 'institutions', label: 'Institutions', icon: Grid, color: 'orange' },
  { id: 'reports', label: 'Reports', icon: FileText, color: 'cyan' },
];

function GlobalSearch() {
  const [query, setQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState([
    'React Fundamentals',
    'ABC University',
    'Dr. Alan Turing',
    'CS-301',
    'Machine Learning',
  ]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef(null);
  const resultsRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const allResults = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();

    const studentResults = [
      { name: 'Student User', email: 'student@edutrack.com', type: 'student', details: 'ABC University - Computer Science', status: 'Active' },
      { name: 'John Doe', email: 'john@gmail.com', type: 'student', details: 'XYZ Training Institute - Web Development', status: 'Active' },
      { name: 'Aisha Khan', email: 'aisha@gmail.com', type: 'student', details: 'ABC University - Computer Science', status: 'Pending' },
    ].filter(s => s.name.toLowerCase().includes(q) || s.email.toLowerCase().includes(q) || s.details.toLowerCase().includes(q));

    const teacherResults = teachers.filter(t =>
      t.name.toLowerCase().includes(q) || t.subject.toLowerCase().includes(q) || t.institution.toLowerCase().includes(q) || t.email.toLowerCase().includes(q)
    ).map(t => ({ ...t, type: 'teacher' }));

    const courseResults = courses.filter(c =>
      c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q) || c.department.toLowerCase().includes(q) || c.instructor.toLowerCase().includes(q)
    ).map(c => ({ ...c, type: 'course' }));

    const institutionResults = institutions.filter(i =>
      i.name.toLowerCase().includes(q) || i.location.toLowerCase().includes(q)
    ).map(i => ({ ...i, type: 'institution' }));

    const reportResults = [
      { name: 'Attendance Report', details: `Records matching "${query}"`, type: 'report', status: 'Available' },
      { name: 'Exam Results Report', details: `Results matching "${query}"`, type: 'report', status: 'Available' },
      { name: 'Performance Analytics', details: `Analytics matching "${query}"`, type: 'report', status: 'Available' },
      { name: 'Fee Collection Report', details: `Financial data matching "${query}"`, type: 'report', status: 'Available' },
    ].filter(r => r.name.toLowerCase().includes(q) || r.details.toLowerCase().includes(q));

    return { students: studentResults, teachers: teacherResults, courses: courseResults, institutions: institutionResults, reports: reportResults };
  }, [query]);

  const totalResults = useMemo(() => {
    if (!allResults.students) return 0;
    return Object.values(allResults).reduce((acc, arr) => acc + arr.length, 0);
  }, [allResults]);

  const filteredCategories = useMemo(() => {
    if (selectedCategory === 'all') return categories;
    return categories.filter(c => c.id === selectedCategory);
  }, [selectedCategory]);

  const flatResults = useMemo(() => {
    if (!allResults.students) return [];
    const results = [];
    filteredCategories.forEach(cat => {
      const items = allResults[cat.id] || [];
      items.forEach(item => results.push({ ...item, categoryId: cat.id, categoryLabel: cat.label, categoryIcon: cat.icon, categoryColor: cat.color }));
    });
    return results;
  }, [allResults, filteredCategories]);

  const handleSelect = useCallback((result) => {
    if (query.trim() && !recentSearches.includes(query.trim())) {
      setRecentSearches(prev => [query.trim(), ...prev.slice(0, 9)]);
    }
  }, [query, recentSearches]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => Math.min(prev + 1, flatResults.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => Math.max(prev - 1, -1));
    } else if (e.key === 'Enter' && selectedIndex >= 0 && flatResults[selectedIndex]) {
      handleSelect(flatResults[selectedIndex]);
    }
  }, [flatResults, selectedIndex, handleSelect]);

  useEffect(() => {
    setSelectedIndex(-1);
  }, [query, selectedCategory]);

  const removeRecent = (term) => {
    setRecentSearches(prev => prev.filter(s => s !== term));
  };

  const clearRecent = () => {
    setRecentSearches([]);
  };

  return (
    <motion.div
      className="global-search"
      initial="hidden"
      animate="show"
      variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } }}
    >
      <motion.div variants={fadeUp}>
        <PageHeader title="Search" subtitle="Search across all students, teachers, courses, institutions, and reports." />
      </motion.div>

      <motion.div className="global-search__bar-wrapper" variants={fadeUp}>
        <div className="global-search__bar">
          <Search className="global-search__bar-icon" />
          <input
            ref={inputRef}
            type="text"
            className="global-search__input"
            placeholder="Search anything... students, teachers, courses, institutions..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            aria-label="Global search"
          />
          {query && (
            <button className="global-search__clear" onClick={() => setQuery('')} aria-label="Clear search">
              <X />
            </button>
          )}
          <div className="global-search__bar-shortcuts">
            <span className="global-search__kbd">Ctrl</span>
            <span className="global-search__kbd">K</span>
          </div>
        </div>
      </motion.div>

      {query.trim() && (
        <motion.div className="global-search__filters" variants={fadeUp}>
          <button
            className={`global-search__filter ${selectedCategory === 'all' ? 'global-search__filter--active' : ''}`}
            onClick={() => setSelectedCategory('all')}
          >
            All ({totalResults})
          </button>
          {categories.map(cat => {
            const count = allResults[cat.id]?.length || 0;
            if (count === 0 && selectedCategory !== 'all') return null;
            return (
              <button
                key={cat.id}
                className={`global-search__filter global-search__filter--${cat.color} ${selectedCategory === cat.id ? 'global-search__filter--active' : ''}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                <cat.icon />
                {cat.label} ({count})
              </button>
            );
          })}
        </motion.div>
      )}

      <div className="global-search__content">
        {!query.trim() && (
          <>
            {recentSearches.length > 0 && (
              <motion.div className="global-search__recent" variants={fadeUp}>
                <div className="global-search__recent-header">
                  <Clock />
                  <h3>Recent Searches</h3>
                  <button className="global-search__clear-all" onClick={clearRecent}>Clear all</button>
                </div>
                <div className="global-search__recent-list">
                  {recentSearches.map((term, i) => (
                    <motion.button
                      key={term}
                      className="global-search__recent-item"
                      onClick={() => setQuery(term)}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <Clock />
                      <span>{term}</span>
                      <X className="global-search__recent-remove" onClick={(e) => { e.stopPropagation(); removeRecent(term); }} />
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            <motion.div className="global-search__empty-state" variants={fadeUp}>
              <Search className="global-search__empty-icon" />
              <h3>Search EduTrack</h3>
              <p>Type to search across all data including students, teachers, courses, institutions, and reports.</p>
              <div className="global-search__hints">
                <div className="global-search__hint"><User /> Search students by name or email</div>
                <div className="global-search__hint"><Book /> Find courses by name or code</div>
                <div className="global-search__hint"><Grid /> Locate institutions by name or location</div>
                <div className="global-search__hint"><FileText /> Access reports and analytics</div>
              </div>
            </motion.div>
          </>
        )}

        {query.trim() && totalResults === 0 && (
          <motion.div className="global-search__no-results" variants={fadeUp}>
            <Search className="global-search__no-results-icon" />
            <h3>No results found</h3>
            <p>No matches found for "<strong>{query}</strong>". Try different keywords or check spelling.</p>
          </motion.div>
        )}

        {query.trim() && totalResults > 0 && (
          <div className="global-search__results" ref={resultsRef}>
            {filteredCategories.map(cat => {
              const items = allResults[cat.id] || [];
              if (items.length === 0) return null;
              return (
                <motion.div key={cat.id} className="global-search__section" variants={fadeUp}>
                  <div className={`global-search__section-header global-search__section-header--${cat.color}`}>
                    <cat.icon />
                    <h3>{cat.label}</h3>
                    <span className="global-search__section-count">{items.length}</span>
                  </div>
                  <div className="global-search__section-items">
                    {items.map((item, idx) => {
                      const flatIdx = flatResults.findIndex(r => r.id === item.id && r.type === item.type && r.categoryId === cat.id);
                      return (
                        <motion.div
                          key={item.id || idx}
                          className={`global-search__result ${selectedIndex === flatIdx ? 'global-search__result--selected' : ''}`}
                          onClick={() => handleSelect(item)}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.03 }}
                          whileHover={{ x: 4 }}
                        >
                          <div className={`global-search__result-icon global-search__result-icon--${cat.color}`}>
                            <cat.icon />
                          </div>
                          <div className="global-search__result-info">
                            <h4>{item.name}</h4>
                            <p>{item.details || item.email || item.location || item.instructor || `Code: ${item.code}`}</p>
                            {item.status && (
                              <span className={`global-search__result-status global-search__result-status--${item.status.toLowerCase().replace(/\s+/g, '-')}`}>
                                {item.status}
                              </span>
                            )}
                          </div>
                          <ArrowRight className="global-search__result-arrow" />
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {query.trim() && totalResults > 0 && (
          <motion.div className="global-search__keyboard-hint" variants={fadeUp}>
            <ArrowUp /> <ArrowDown /> Navigate &nbsp; <CornerDownLeft /> Select &nbsp; <span className="global-search__kbd">Esc</span> Clear
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

export default GlobalSearch;
