/**
 * @fileoverview Student management service.
 * @description Mock implementation. Replace BASE_URL with real API endpoints.
 */

import { studentAttendance, studentResults, studentAssignments } from '../data/mockData';
import { attendanceRecords, studentTimeline } from '../data/enterpriseData';

const BASE_URL = '/api/students';
const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

const defaultStudents = [
  { id: 's-1', name: 'Student User', email: 'student@edutrack.com', role: 'student', institution: 'ABC University', department: 'Computer Science', status: 'Active', enrollmentDate: '2025-08-15', gpa: 3.8 },
  { id: 's-2', name: 'John Doe', email: 'john@gmail.com', role: 'student', institution: 'XYZ Training Institute', department: 'Web Development', status: 'Active', enrollmentDate: '2026-01-10', gpa: 3.5 },
  { id: 's-3', name: 'Aisha Khan', email: 'aisha@gmail.com', role: 'student', institution: 'ABC University', department: 'Computer Science', status: 'Pending', enrollmentDate: '2026-06-01', gpa: null },
  { id: 's-4', name: 'Rahul Sharma', email: 'rahul@gmail.com', role: 'student', institution: 'Global Institute of Tech', department: 'Data Science', status: 'Active', enrollmentDate: '2025-09-01', gpa: 3.9 },
  { id: 's-5', name: 'Maria Garcia', email: 'maria@gmail.com', role: 'student', institution: 'Pacific Arts College', department: 'Business Administration', status: 'Active', enrollmentDate: '2025-08-20', gpa: 3.6 },
];

let studentsStore = [...defaultStudents];

/**
 * Get all students.
 * @returns {Promise<Array>}
 */
export async function getAll() {
  await delay();
  return [...studentsStore];
}

/**
 * Get a single student by ID.
 * @param {string} id
 * @returns {Promise<object|undefined>}
 */
export async function getById(id) {
  await delay();
  return studentsStore.find((s) => s.id === id);
}

/**
 * Create a new student.
 * @param {object} data
 * @returns {Promise<object>}
 */
export async function create(data) {
  await delay();
  const newStudent = {
    id: `s-${Date.now()}`,
    status: 'Active',
    enrollmentDate: new Date().toISOString().split('T')[0],
    ...data,
  };
  studentsStore.push(newStudent);
  return newStudent;
}

/**
 * Update an existing student.
 * @param {string} id
 * @param {object} updates
 * @returns {Promise<object|null>}
 */
export async function update(id, updates) {
  await delay();
  const index = studentsStore.findIndex((s) => s.id === id);
  if (index === -1) return null;
  studentsStore[index] = { ...studentsStore[index], ...updates };
  return studentsStore[index];
}

/**
 * Delete a student by ID.
 * @param {string} id
 * @returns {Promise<{success: boolean}>}
 */
export async function remove(id) {
  await delay();
  const before = studentsStore.length;
  studentsStore = studentsStore.filter((s) => s.id !== id);
  return { success: studentsStore.length < before };
}

/**
 * Get a student's full academic profile.
 * @param {string} id
 * @returns {Promise<object>}
 */
export async function getProfile(id) {
  await delay();
  const student = studentsStore.find((s) => s.id === id);
  if (!student) return null;
  return {
    ...student,
    attendance: studentAttendance,
    results: studentResults,
    assignments: studentAssignments,
  };
}

/**
 * Get timeline events for a student.
 * @param {string} id
 * @returns {Promise<Array>}
 */
export async function getTimeline(id) {
  await delay();
  return [...studentTimeline];
}

/**
 * Get recent activities for a student.
 * @param {string} id
 * @returns {Promise<Array>}
 */
export async function getActivities(id) {
  await delay();
  return [
    { id: 1, type: 'assignment', message: 'Submitted Assignment 2: SQL Normalization', time: '2 hours ago', icon: 'check' },
    { id: 2, type: 'attendance', message: 'Marked present for CS-301', time: '5 hours ago', icon: 'check' },
    { id: 3, type: 'grade', message: 'Algorithms Final Results published', time: '1 day ago', icon: 'award' },
  ];
}

/**
 * Get students filtered by institution.
 * @param {string} institution
 * @returns {Promise<Array>}
 */
export async function getByInstitution(institution) {
  await delay();
  return studentsStore.filter((s) => s.institution === institution);
}

/**
 * Get students filtered by status.
 * @param {string} status
 * @returns {Promise<Array>}
 */
export async function getByStatus(status) {
  await delay();
  return studentsStore.filter((s) => s.status === status);
}
