/**
 * @fileoverview Examination management service.
 * @description Mock implementation. Replace BASE_URL with real API endpoints.
 */

import { exams, examResults } from '../data/enterpriseData';
import { studentResults } from '../data/mockData';

const BASE_URL = '/api/exams';
const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

let examsStore = [...exams];

/**
 * Get all exams.
 * @returns {Promise<Array>}
 */
export async function getAll() {
  await delay();
  return [...examsStore];
}

/**
 * Get upcoming exams only.
 * @returns {Promise<Array>}
 */
export async function getUpcoming() {
  await delay();
  return examsStore.filter((e) => e.status === 'Upcoming');
}

/**
 * Get past/completed exams only.
 * @returns {Promise<Array>}
 */
export async function getPast() {
  await delay();
  return examsStore.filter((e) => e.status === 'Completed');
}

/**
 * Get a single exam by ID.
 * @param {string} id
 * @returns {Promise<object|undefined>}
 */
export async function getById(id) {
  await delay();
  return examsStore.find((e) => e.id === id);
}

/**
 * Get results for all exams or a specific student.
 * @param {string} [studentEmail]
 * @returns {Promise<Array>}
 */
export async function getResults(studentEmail) {
  await delay();
  if (studentEmail) {
    return examResults.filter((r) => r.student === studentEmail);
  }
  return [...examResults];
}

/**
 * Get a student's grade card.
 * @param {string} studentEmail
 * @returns {Promise<object>}
 */
export async function getGradeCard(studentEmail) {
  await delay();
  const results = examResults.filter((r) => r.student === studentEmail);
  const totalMarks = results.reduce((sum, r) => sum + r.marks, 0);
  const totalPossible = results.reduce((sum, r) => sum + r.totalMarks, 0);
  const average = totalPossible > 0 ? ((totalMarks / totalPossible) * 100).toFixed(1) : 0;

  return {
    student: studentEmail,
    results,
    totalMarks,
    totalPossible,
    percentage: average,
    gradePointAverage: results.length > 0
      ? (results.reduce((sum, r) => sum + r.gradePoint, 0) / results.length).toFixed(2)
      : 0,
  };
}

/**
 * Get performance metrics for a student.
 * @param {string} studentEmail
 * @returns {Promise<object>}
 */
export async function getPerformance(studentEmail) {
  await delay();
  const results = examResults.filter((r) => r.student === studentEmail);
  const courseResults = studentResults.filter((r) => {
    const student = { 'student@edutrack.com': 'ABC University', 'john@gmail.com': 'XYZ Training Institute' };
    return r.institution === student[studentEmail];
  });

  return {
    examsAttempted: results.length,
    averageMarks: results.length > 0
      ? results.reduce((sum, r) => sum + (r.marks / r.totalMarks) * 100, 0) / results.length
      : 0,
    highestScore: results.length > 0 ? Math.max(...results.map((r) => r.marks)) : 0,
    lowestScore: results.length > 0 ? Math.min(...results.map((r) => r.marks)) : 0,
    courseResults,
  };
}
