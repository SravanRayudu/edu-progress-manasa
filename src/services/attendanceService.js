/**
 * @fileoverview Attendance management service.
 * @description Mock implementation. Replace BASE_URL with real API endpoints.
 */

import { attendanceRecords } from '../data/enterpriseData';
import { studentAttendance } from '../data/mockData';

const BASE_URL = '/api/attendance';
const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

let attendanceStore = [...attendanceRecords];

const today = new Date().toISOString().split('T')[0];

/**
 * Get today's attendance records.
 * @returns {Promise<Array>}
 */
export async function getToday() {
  await delay();
  return attendanceStore.filter((a) => a.date === today);
}

/**
 * Get attendance for the current week.
 * @returns {Promise<Array>}
 */
export async function getWeekly() {
  await delay();
  const now = new Date();
  const weekStart = new Date(now);
  weekStart.setDate(now.getDate() - now.getDay());
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 6);

  const startStr = weekStart.toISOString().split('T')[0];
  const endStr = weekEnd.toISOString().split('T')[0];

  return attendanceStore.filter((a) => a.date >= startStr && a.date <= endStr);
}

/**
 * Get attendance for the current month.
 * @returns {Promise<Array>}
 */
export async function getMonthly() {
  await delay();
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const prefix = `${year}-${month}`;
  return attendanceStore.filter((a) => a.date.startsWith(prefix));
}

/**
 * Get attendance records for a specific student.
 * @param {string} studentEmail
 * @returns {Promise<Array>}
 */
export async function getByStudent(studentEmail) {
  await delay();
  return attendanceStore.filter((a) => a.student === studentEmail);
}

/**
 * Get attendance records for a specific course.
 * @param {string} courseCode
 * @returns {Promise<Array>}
 */
export async function getByCourse(courseCode) {
  await delay();
  return attendanceStore.filter((a) => a.course === courseCode);
}

/**
 * Mark attendance for a student in a course.
 * @param {{ student: string, course: string, date: string, status: string, remarks?: string }} record
 * @returns {Promise<object>}
 */
export async function markAttendance(record) {
  await delay();
  const newRecord = {
    id: `att-${Date.now()}`,
    timeIn: record.status === 'Present' ? '09:00' : '',
    timeOut: record.status === 'Present' ? '10:30' : '',
    ...record,
  };
  attendanceStore.push(newRecord);
  return newRecord;
}

/**
 * Get attendance statistics summary.
 * @returns {Promise<object>}
 */
export async function getStats() {
  await delay();
  const total = attendanceStore.length;
  const present = attendanceStore.filter((a) => a.status === 'Present').length;
  const absent = attendanceStore.filter((a) => a.status === 'Absent').length;
  const late = attendanceStore.filter((a) => a.status === 'Late').length;
  const leave = attendanceStore.filter((a) => a.status === 'Leave').length;

  return {
    total,
    present,
    absent,
    late,
    leave,
    presentPercentage: total > 0 ? ((present / total) * 100).toFixed(1) : 0,
  };
}
