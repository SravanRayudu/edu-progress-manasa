/**
 * @fileoverview Assignment management service.
 * @description Mock implementation. Replace BASE_URL with real API endpoints.
 */

import { studentAssignments } from '../data/mockData';

const BASE_URL = '/api/assignments';
const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

const ASSIGNMENTS_STORAGE_KEY = 'edutrack-assignments-detail';

const defaultAssignments = [
  ...studentAssignments,
  { id: 7, title: 'Machine Learning Project', course: 'Machine Learning Foundations', code: 'DS-201', dueDate: 'Jul 15, 2026', status: 'Pending', description: 'Build a classification model using scikit-learn.', maxScore: 100, assignedTo: 'student@edutrack.com' },
  { id: 8, title: 'Linear Algebra Problem Set', course: 'Linear Algebra', code: 'MATH-101', dueDate: 'Jul 10, 2026', status: 'Pending', description: 'Solve eigenvalue and matrix decomposition problems.', maxScore: 50, assignedTo: 'student@edutrack.com' },
];

const readStored = () => {
  if (typeof window === 'undefined') return defaultAssignments;
  try {
    const stored = window.localStorage.getItem(ASSIGNMENTS_STORAGE_KEY);
    if (!stored) return defaultAssignments;
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : defaultAssignments;
  } catch {
    return defaultAssignments;
  }
};

const writeStored = (data) => {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(ASSIGNMENTS_STORAGE_KEY, JSON.stringify(data));
  }
};

let assignmentsStore = readStored();

/**
 * Get all assignments.
 * @returns {Promise<Array>}
 */
export async function getAll() {
  await delay();
  return [...assignmentsStore];
}

/**
 * Get assignments for a specific student.
 * @param {string} studentEmail
 * @returns {Promise<Array>}
 */
export async function getByStudent(studentEmail) {
  await delay();
  return assignmentsStore.filter((a) => a.assignedTo === studentEmail || !a.assignedTo);
}

/**
 * Get assignments created by a specific teacher.
 * @param {string} teacherEmail
 * @returns {Promise<Array>}
 */
export async function getByTeacher(teacherEmail) {
  await delay();
  return assignmentsStore.filter((a) => a.createdBy === teacherEmail);
}

/**
 * Create a new assignment.
 * @param {object} data
 * @returns {Promise<object>}
 */
export async function create(data) {
  await delay();
  const newAssignment = {
    id: Date.now(),
    status: 'Pending',
    ...data,
  };
  assignmentsStore.push(newAssignment);
  writeStored(assignmentsStore);
  return newAssignment;
}

/**
 * Update an existing assignment.
 * @param {number} id
 * @param {object} updates
 * @returns {Promise<object|null>}
 */
export async function update(id, updates) {
  await delay();
  const index = assignmentsStore.findIndex((a) => a.id === id);
  if (index === -1) return null;
  assignmentsStore[index] = { ...assignmentsStore[index], ...updates };
  writeStored(assignmentsStore);
  return assignmentsStore[index];
}

/**
 * Submit an assignment (student action).
 * @param {number} id
 * @param {object} submission - Submission data (file URL, notes, etc.)
 * @returns {Promise<object|null>}
 */
export async function submit(id, submission = {}) {
  await delay();
  const index = assignmentsStore.findIndex((a) => a.id === id);
  if (index === -1) return null;
  assignmentsStore[index] = {
    ...assignmentsStore[index],
    status: 'Submitted',
    submittedAt: new Date().toISOString(),
    submission,
  };
  writeStored(assignmentsStore);
  return assignmentsStore[index];
}

/**
 * Grade a submitted assignment (teacher action).
 * @param {number} id
 * @param {{ score: number, remarks?: string }} gradeData
 * @returns {Promise<object|null>}
 */
export async function grade(id, gradeData) {
  await delay();
  const index = assignmentsStore.findIndex((a) => a.id === id);
  if (index === -1) return null;
  assignmentsStore[index] = {
    ...assignmentsStore[index],
    status: 'Graded',
    score: gradeData.score,
    remarks: gradeData.remarks || '',
    gradedAt: new Date().toISOString(),
  };
  writeStored(assignmentsStore);
  return assignmentsStore[index];
}

/**
 * Get assignment statistics.
 * @returns {Promise<object>}
 */
export async function getStats() {
  await delay();
  const total = assignmentsStore.length;
  const pending = assignmentsStore.filter((a) => a.status === 'Pending').length;
  const submitted = assignmentsStore.filter((a) => a.status === 'Submitted').length;
  const graded = assignmentsStore.filter((a) => a.status === 'Graded').length;

  return {
    total,
    pending,
    submitted,
    graded,
    averageScore: graded > 0
      ? assignmentsStore
          .filter((a) => a.status === 'Graded' && a.score != null)
          .reduce((sum, a, _, arr) => sum + a.score / arr.length, 0)
          .toFixed(1)
      : 0,
  };
}
