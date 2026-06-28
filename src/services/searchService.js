/**
 * @fileoverview Global search service across all entity types.
 * @description Mock implementation. Replace BASE_URL with real API endpoints.
 */

import { institutions, teachers, classes } from '../data/mockData';
import { courses, departments } from '../data/enterpriseData';

const BASE_URL = '/api/search';
const delay = (ms = 200) => new Promise((resolve) => setTimeout(resolve, ms));

const defaultStudents = [
  { id: 's-1', name: 'Student User', email: 'student@edutrack.com', institution: 'ABC University', type: 'student' },
  { id: 's-2', name: 'John Doe', email: 'john@gmail.com', institution: 'XYZ Training Institute', type: 'student' },
  { id: 's-3', name: 'Aisha Khan', email: 'aisha@gmail.com', institution: 'ABC University', type: 'student' },
  { id: 's-4', name: 'Rahul Sharma', email: 'rahul@gmail.com', institution: 'Global Institute of Tech', type: 'student' },
  { id: 's-5', name: 'Maria Garcia', email: 'maria@gmail.com', institution: 'Pacific Arts College', type: 'student' },
];

/**
 * Perform a global search across students, teachers, courses, and institutions.
 * @param {string} query - Search query string
 * @returns {Promise<{students: Array, teachers: Array, courses: Array, institutions: Array, total: number}>}
 */
export async function globalSearch(query) {
  await delay();
  if (!query || query.trim().length === 0) {
    return { students: [], teachers: [], courses: [], institutions: [], total: 0 };
  }

  const q = query.toLowerCase().trim();

  const students = defaultStudents.filter(
    (s) =>
      s.name.toLowerCase().includes(q) ||
      s.email.toLowerCase().includes(q) ||
      s.institution.toLowerCase().includes(q),
  );

  const teacherResults = teachers.filter(
    (t) =>
      t.name.toLowerCase().includes(q) ||
      t.email.toLowerCase().includes(q) ||
      t.subject.toLowerCase().includes(q) ||
      t.department.toLowerCase().includes(q) ||
      t.institution.toLowerCase().includes(q),
  );

  const courseResults = courses.filter(
    (c) =>
      c.name.toLowerCase().includes(q) ||
      c.code.toLowerCase().includes(q) ||
      c.department.toLowerCase().includes(q) ||
      c.institution.toLowerCase().includes(q) ||
      c.instructor.toLowerCase().includes(q),
  );

  const institutionResults = institutions.filter(
    (i) =>
      i.name.toLowerCase().includes(q) ||
      i.location.toLowerCase().includes(q),
  );

  return {
    students,
    teachers: teacherResults,
    courses: courseResults,
    institutions: institutionResults,
    total: students.length + teacherResults.length + courseResults.length + institutionResults.length,
  };
}
