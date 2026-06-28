import { useState } from 'react';
import { motion } from 'framer-motion';
import './EnterpriseTable.css';

function EnterpriseTable({ columns, data, onRowClick, emptyMessage = 'No data available' }) {
  const [sortKey, setSortKey] = useState(null);
  const [sortDir, setSortDir] = useState('asc');

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const sortedData = [...data].sort((a, b) => {
    if (!sortKey) return 0;
    const valA = a[sortKey];
    const valB = b[sortKey];
    if (valA == null) return 1;
    if (valB == null) return -1;
    const cmp = typeof valA === 'string' ? valA.localeCompare(valB) : valA - valB;
    return sortDir === 'asc' ? cmp : -cmp;
  });

  return (
    <div className="ds-table-wrapper">
      <table className="ds-table">
        <thead className="ds-table__head">
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                className={`ds-table__th ${col.sortable ? 'ds-table__th--sortable' : ''}`}
                onClick={() => col.sortable && handleSort(col.key)}
              >
                <span className="ds-table__th-content">
                  {col.label}
                  {col.sortable && (
                    <span className="ds-table__sort-icon">
                      {sortKey === col.key ? (
                        sortDir === 'asc' ? '↑' : '↓'
                      ) : '↕'}
                    </span>
                  )}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="ds-table__body">
          {sortedData.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="ds-table__empty">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            sortedData.map((row, idx) => (
              <motion.tr
                key={row.id || idx}
                className={`ds-table__row ${onRowClick ? 'ds-table__row--clickable' : ''}`}
                onClick={() => onRowClick?.(row)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: idx * 0.02 }}
              >
                {columns.map((col) => (
                  <td key={col.key} className="ds-table__td">
                    {col.render ? col.render(row[col.key], row) : row[col.key]}
                  </td>
                ))}
              </motion.tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default EnterpriseTable;
