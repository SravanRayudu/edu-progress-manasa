/**
 * @fileoverview Teacher management service.
 * @description Mock implementation. Replace BASE_URL with real API endpoints.
 */

import { teachers, classes } from '../data/mockData';
import { teacherTimetable, studentTimeline } from '../data/enterpriseData';

const BASE_URL = '/api/teachers';
const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

let teachersStore = [...teachers];

/**
 * Get all teachers.
 * @returns {Promise<Array>}
 */
export async function getAll() {
  await delay();
  return [...teachersStore];
}

/**
 * Get a single teacher by ID.
 * @param {number} id
 * @returns {Promise<object|undefined>}
 */
export async function getById(id) {
  await delay();
  return teachersStore.find((t) => t.id === id);
}

/**
 * Create a new teacher.
 * @param {object} data
 * @returns {Promise<object>}
 */
export async function create(data) {
  await delay();
  const newTeacher = {
    id: Date.now(),
    status: 'Active',
    rating: 0,
    students: 0,
    ...data,
  };
  teachersStore.push(newTeacher);
  return newTeacher;
}

/**
 * Update an existing teacher.
 * @param {number} id
 * @param {object} updates
 * @returns {Promise<object|null>}
 */
export async function update(id, updates) {
  await delay();
  const index = teachersStore.findIndex((t) => t.id === id);
  if (index === -1) return null;
  teachersStore[index] = { ...teachersStore[index], ...updates };
  return teachersStore[index];
}

/**
 * Delete a teacher by ID.
 * @param {number} id
 * @returns {Promise<{success: boolean}>}
 */
export async function remove(id) {
  await delay();
  const before = teachersStore.length;
  teachersStore = teachersStore.filter((t) => t.id !== id);
  return { success: teachersStore.length < before };
}

/**
 * Get a teacher's full profile including assigned classes.
 * @param {number} id
 * @returns {Promise<object>}
 */
export async function getProfile(id) {
  await delay();
  const teacher = teachersStore.find((t) => t.id === id);
  if (!teacher) return null;
  const assignedClasses = classes.filter((c) => c.teacher === teacher.name);
  return {
    ...teacher,
    classes: assignedClasses,
  };
}

/**
 * Get the timetable for a teacher.
 * @param {number} id
 * @returns {Promise<Array>}
 */
export async function getTimetable(id) {
  await delay();
  return [...teacherTimetable];
}

/**
 * Get recent activities for a teacher.
 * @param {number} id
 * @returns {Promise<Array>}
 */
export async function getActivities(id) {
  await delay();
  return [
    { id: 1, type: 'assignment', message: 'New assignment graded for CS-301', time: '1 hour ago', icon: 'check' },
    { id: 2, type: 'update', message: 'Course material updated for Data Structures', time: '3 hours ago', icon: 'edit' },
    { id: 3, type: 'announcement', message: 'Published announcement for midterm schedule', time: '1 day ago', icon: 'bell' },
  ];
}

/**
 * Get teachers filtered by institution.
 * @param {string} institution
 * @returns {Promise<Array>}
 */
export async function getByInstitution(institution) {
  await delay();
  return teachersStore.filter((t) => t.institution === institution);
}
