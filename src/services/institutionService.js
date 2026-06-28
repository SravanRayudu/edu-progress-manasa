/**
 * @fileoverview Institution management service.
 * @description Mock implementation. Replace BASE_URL with real API endpoints.
 */

import { institutions, teachers, classes } from '../data/mockData';
import { departments } from '../data/enterpriseData';

const BASE_URL = '/api/institutions';
const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

let institutionsStore = [...institutions];

/**
 * Get all institutions.
 * @returns {Promise<Array>}
 */
export async function getAll() {
  await delay();
  return [...institutionsStore];
}

/**
 * Get a single institution by ID.
 * @param {string} id
 * @returns {Promise<object|undefined>}
 */
export async function getById(id) {
  await delay();
  return institutionsStore.find((inst) => inst.id === id);
}

/**
 * Create a new institution.
 * @param {object} data
 * @returns {Promise<object>}
 */
export async function create(data) {
  await delay();
  const newInstitution = {
    id: data.name.toLowerCase().replace(/\s+/g, '-'),
    students: 0,
    teachers: 0,
    departments: 0,
    rating: 0,
    status: 'Active',
    ...data,
  };
  institutionsStore.push(newInstitution);
  return newInstitution;
}

/**
 * Update an existing institution.
 * @param {string} id
 * @param {object} updates
 * @returns {Promise<object|null>}
 */
export async function update(id, updates) {
  await delay();
  const index = institutionsStore.findIndex((inst) => inst.id === id);
  if (index === -1) return null;
  institutionsStore[index] = { ...institutionsStore[index], ...updates };
  return institutionsStore[index];
}

/**
 * Delete an institution by ID.
 * @param {string} id
 * @returns {Promise<{success: boolean}>}
 */
export async function remove(id) {
  await delay();
  const before = institutionsStore.length;
  institutionsStore = institutionsStore.filter((inst) => inst.id !== id);
  return { success: institutionsStore.length < before };
}

/**
 * Get aggregate statistics for all institutions.
 * @returns {Promise<object>}
 */
export async function getStats() {
  await delay();
  const totalStudents = institutionsStore.reduce((sum, inst) => sum + inst.students, 0);
  const totalTeachers = institutionsStore.reduce((sum, inst) => sum + inst.teachers, 0);
  const totalDepartments = institutionsStore.reduce((sum, inst) => sum + inst.departments, 0);
  return {
    totalInstitutions: institutionsStore.length,
    totalStudents,
    totalTeachers,
    totalDepartments,
    averageRating: institutionsStore.reduce((sum, inst) => sum + inst.rating, 0) / institutionsStore.length,
  };
}

/**
 * Get members (teachers) for an institution.
 * @param {string} institutionId
 * @returns {Promise<Array>}
 */
export async function getMembers(institutionId) {
  await delay();
  const inst = institutionsStore.find((i) => i.id === institutionId);
  if (!inst) return [];
  return teachers.filter((t) => t.institution === inst.name);
}

/**
 * Get timeline/activity log for an institution.
 * @param {string} institutionId
 * @returns {Promise<Array>}
 */
export async function getTimeline(institutionId) {
  await delay();
  const inst = institutionsStore.find((i) => i.id === institutionId);
  if (!inst) return [];
  return [
    { id: 1, type: 'enrollment', message: `New semester started at ${inst.name}`, date: '2026-06-15 09:00', icon: 'book' },
    { id: 2, type: 'update', message: `Course catalog updated for ${inst.name}`, date: '2026-06-10 14:00', icon: 'edit' },
    { id: 3, type: 'announcement', message: `New announcement published for ${inst.name}`, date: '2026-06-05 11:00', icon: 'bell' },
  ];
}
