/**
 * @fileoverview Reporting service for generating academic and administrative reports.
 * @description Mock implementation. Replace BASE_URL with real API endpoints.
 */

import { institutions, teachers, classes, studentAttendance, studentResults } from '../data/mockData';
import { departments, courses, attendanceRecords, examResults, exams } from '../data/enterpriseData';

const BASE_URL = '/api/reports';
const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Get a student's academic report.
 * @param {string} studentEmail
 * @returns {Promise<object>}
 */
export async function getStudentReport(studentEmail) {
  await delay();
  const results = examResults.filter((r) => r.student === studentEmail);
  const attendance = attendanceRecords.filter((a) => a.student === studentEmail);
  const totalClasses = attendance.length;
  const presentClasses = attendance.filter((a) => a.status === 'Present').length;

  return {
    student: studentEmail,
    generatedAt: new Date().toISOString(),
    academics: {
      coursesEnrolled: studentResults.length,
      averageGradePoint: results.length > 0
        ? (results.reduce((sum, r) => sum + r.gradePoint, 0) / results.length).toFixed(2)
        : 0,
      totalExamsTaken: results.length,
    },
    attendance: {
      totalClasses,
      presentClasses,
      absentClasses: attendance.filter((a) => a.status === 'Absent').length,
      attendancePercentage: totalClasses > 0 ? ((presentClasses / totalClasses) * 100).toFixed(1) : 0,
    },
    recentGrades: results.slice(0, 5),
  };
}

/**
 * Get attendance report for a course or institution.
 * @param {{ course?: string, institution?: string, dateRange?: { start: string, end: string } }} filters
 * @returns {Promise<object>}
 */
export async function getAttendanceReport(filters = {}) {
  await delay();
  let records = [...attendanceRecords];

  if (filters.course) {
    records = records.filter((r) => r.course === filters.course);
  }

  if (filters.dateRange) {
    records = records.filter(
      (r) => r.date >= filters.dateRange.start && r.date <= filters.dateRange.end,
    );
  }

  const total = records.length;
  const present = records.filter((r) => r.status === 'Present').length;
  const absent = records.filter((r) => r.status === 'Absent').length;
  const late = records.filter((r) => r.status === 'Late').length;

  return {
    generatedAt: new Date().toISOString(),
    filters,
    summary: {
      total,
      present,
      absent,
      late,
      presentPercentage: total > 0 ? ((present / total) * 100).toFixed(1) : 0,
    },
    records,
  };
}

/**
 * Get exam performance report.
 * @param {{ course?: string, examType?: string }} filters
 * @returns {Promise<object>}
 */
export async function getExamReport(filters = {}) {
  await delay();
  let examList = [...exams];
  let results = [...examResults];

  if (filters.course) {
    examList = examList.filter((e) => e.course === filters.course);
    const examIds = examList.map((e) => e.id);
    results = results.filter((r) => examIds.includes(r.exam));
  }

  if (filters.examType) {
    examList = examList.filter((e) => e.type === filters.examType);
    const examIds = examList.map((e) => e.id);
    results = results.filter((r) => examIds.includes(r.exam));
  }

  return {
    generatedAt: new Date().toISOString(),
    filters,
    exams: examList,
    results,
    summary: {
      totalExams: examList.length,
      completedExams: examList.filter((e) => e.status === 'Completed').length,
      averageMarks: results.length > 0
        ? (results.reduce((sum, r) => sum + (r.marks / r.totalMarks) * 100, 0) / results.length).toFixed(1)
        : 0,
      passRate: results.length > 0
        ? ((results.filter((r) => r.marks >= r.totalMarks * 0.4).length / results.length) * 100).toFixed(1)
        : 0,
    },
  };
}

/**
 * Get overall performance analytics.
 * @param {string} [institutionId]
 * @returns {Promise<object>}
 */
export async function getPerformanceReport(institutionId) {
  await delay();
  const allResults = [...examResults];
  const allAttendance = [...attendanceRecords];

  return {
    generatedAt: new Date().toISOString(),
    institution: institutionId || 'All',
    performance: {
      averageGradePoint: allResults.length > 0
        ? (allResults.reduce((sum, r) => sum + r.gradePoint, 0) / allResults.length).toFixed(2)
        : 0,
      totalExamsConducted: exams.length,
      averageAttendance: allAttendance.length > 0
        ? ((allAttendance.filter((a) => a.status === 'Present').length / allAttendance.length) * 100).toFixed(1)
        : 0,
      topPerformers: allResults
        .sort((a, b) => b.gradePoint - a.gradePoint)
        .slice(0, 5),
    },
  };
}

/**
 * Get department-level report.
 * @param {string} [institutionId]
 * @returns {Promise<object>}
 */
export async function getDepartmentReport(institutionId) {
  await delay();
  let deptList = [...departments];
  if (institutionId) {
    const inst = institutions.find((i) => i.id === institutionId);
    if (inst) {
      deptList = deptList.filter((d) => d.institution === inst.name);
    }
  }

  return {
    generatedAt: new Date().toISOString(),
    institution: institutionId || 'All',
    departments: deptList.map((d) => ({
      ...d,
      courseCount: courses.filter((c) => c.department === d.name).length,
    })),
    summary: {
      totalDepartments: deptList.length,
      totalStudents: deptList.reduce((sum, d) => sum + d.students, 0),
      totalTeachers: deptList.reduce((sum, d) => sum + d.teachers, 0),
      totalBudget: deptList.reduce((sum, d) => sum + d.budget, 0),
    },
  };
}

/**
 * Get institution-level summary report.
 * @param {string} institutionId
 * @returns {Promise<object>}
 */
export async function getInstitutionReport(institutionId) {
  await delay();
  const inst = institutions.find((i) => i.id === institutionId);
  if (!inst) return null;

  const instCourses = courses.filter((c) => c.institution === inst.name);
  const instTeachers = teachers.filter((t) => t.institution === inst.name);
  const instDepartments = departments.filter((d) => d.institution === inst.name);

  return {
    generatedAt: new Date().toISOString(),
    institution: inst,
    summary: {
      totalStudents: inst.students,
      totalTeachers: inst.teachers,
      totalDepartments: instDepartments.length,
      totalCourses: instCourses.length,
      rating: inst.rating,
    },
    courses: instCourses,
    teachers: instTeachers,
    departments: instDepartments,
  };
}
