import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './FilterBar.css';

function FilterBar({ filters = [], searchTerm, onSearchChange, onFilterChange, onClear }) {
  const [activeFilters, setActiveFilters] = useState({});

  const handleFilterChange = (key, value) => {
    const next = { ...activeFilters, [key]: value };
    if (!value) delete next[key];
    setActiveFilters(next);
    onFilterChange?.(next);
  };

  const handleClear = () => {
    setActiveFilters({});
    onSearchChange?.('');
    onClear?.();
  };

  const hasActiveFilters = Object.keys(activeFilters).length > 0 || searchTerm;

  return (
    <div className="ds-filter-bar">
      <div className="ds-filter-bar__search">
        <svg className="ds-filter-bar__search-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
          <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.5"/>
          <path d="M11 11l3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
        <input
          type="text"
          className="ds-filter-bar__search-input"
          value={searchTerm || ''}
          onChange={(e) => onSearchChange?.(e.target.value)}
          placeholder="Search..."
        />
      </div>
      <div className="ds-filter-bar__filters">
        {filters.map((filter) => (
          <div key={filter.key} className="ds-filter-bar__filter">
            <select
              className={`ds-filter-bar__select ${activeFilters[filter.key] ? 'ds-filter-bar__select--active' : ''}`}
              value={activeFilters[filter.key] || ''}
              onChange={(e) => handleFilterChange(filter.key, e.target.value)}
            >
              <option value="">{filter.label}</option>
              {filter.options.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        ))}
      </div>
      <AnimatePresence>
        {hasActiveFilters && (
          <motion.button
            className="ds-filter-bar__clear"
            onClick={handleClear}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.15 }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M10.5 3.5L3.5 10.5M3.5 3.5l7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            Clear filters
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

export default FilterBar;
