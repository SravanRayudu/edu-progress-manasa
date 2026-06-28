import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './SearchOverlay.css';

function SearchOverlay({ isOpen, onClose, onSearch, results = [] }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else onSearch?.('');
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onSearch]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  const handleChange = (val) => {
    setQuery(val);
    onSearch?.(val);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="ds-search-overlay">
          <motion.div
            className="ds-search-overlay__backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="ds-search-overlay__panel"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <div className="ds-search-overlay__input-wrapper">
              <svg className="ds-search-overlay__icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <circle cx="8.5" cy="8.5" r="5.5" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M13 13l4.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <input
                ref={inputRef}
                type="text"
                className="ds-search-overlay__input"
                value={query}
                onChange={(e) => handleChange(e.target.value)}
                placeholder="Search everything..."
              />
              <kbd className="ds-search-overlay__kbd">ESC</kbd>
            </div>
            {query && (
              <div className="ds-search-overlay__results">
                {results.length === 0 ? (
                  <div className="ds-search-overlay__empty">No results found</div>
                ) : (
                  <ul className="ds-search-overlay__list">
                    {results.map((result, idx) => (
                      <li key={result.id || idx}>
                        <button className="ds-search-overlay__result" onClick={() => { result.onSelect?.(); onClose(); }}>
                          {result.icon && <span className="ds-search-overlay__result-icon">{result.icon}</span>}
                          <div className="ds-search-overlay__result-content">
                            <span className="ds-search-overlay__result-title">{result.title}</span>
                            {result.description && (
                              <span className="ds-search-overlay__result-desc">{result.description}</span>
                            )}
                          </div>
                          {result.shortcut && (
                            <kbd className="ds-search-overlay__result-shortcut">{result.shortcut}</kbd>
                          )}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
            <div className="ds-search-overlay__footer">
              <span><kbd>↑</kbd> <kbd>↓</kbd> to navigate</span>
              <span><kbd>↵</kbd> to select</span>
              <span><kbd>esc</kbd> to close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default SearchOverlay;
