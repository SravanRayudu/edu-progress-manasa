import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Dropdown.css';

function Dropdown({ options = [], value, onChange, placeholder = 'Select...', icon: Icon }) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selected = options.find((o) => o.value === value);

  return (
    <div className="ds-dropdown" ref={ref}>
      <button
        className={`ds-dropdown__trigger ${isOpen ? 'ds-dropdown__trigger--open' : ''}`}
        onClick={() => setIsOpen((o) => !o)}
      >
        {Icon && <Icon />}
        <span className={`ds-dropdown__value ${!selected ? 'ds-dropdown__value--placeholder' : ''}`}>
          {selected ? selected.label : placeholder}
        </span>
        <svg className={`ds-dropdown__arrow ${isOpen ? 'ds-dropdown__arrow--open' : ''}`} width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M3.5 5.25l3.5 3.5 3.5-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.ul
            className="ds-dropdown__menu"
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.15 }}
          >
            {options.map((option) => (
              <li key={option.value}>
                <button
                  className={`ds-dropdown__item ${value === option.value ? 'ds-dropdown__item--active' : ''}`}
                  onClick={() => { onChange(option.value); setIsOpen(false); }}
                >
                  {option.label}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Dropdown;
