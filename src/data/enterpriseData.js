export const departments = [
  { id: 'dept-1', name: 'Computer Science', institution: 'ABC University', head: 'Dr. Alan Turing', courses: 8, students: 320, teachers: 12, status: 'Active', established: 1990, budget: 250000 },
  { id: 'dept-2', name: 'Electrical Engineering', institution: 'ABC University', head: 'Dr. Nikola Tesla', courses: 6, students: 180, teachers: 8, status: 'Active', established: 1985, budget: 200000 },
  { id: 'dept-3', name: 'Web Development', institution: 'XYZ Training Institute', head: 'Dr. Tim Berners-Lee', courses: 4, students: 95, teachers: 5, status: 'Active', established: 2012, budget: 120000 },
  { id: 'dept-4', name: 'Data Science', institution: 'Global Institute of Tech', head: 'Dr. Andrew Ng', courses: 5, students: 150, teachers: 7, status: 'Active', established: 2015, budget: 180000 },
  { id: 'dept-5', name: 'Mathematics', institution: 'Midwest State University', head: 'Dr. Terence Tao', courses: 10, students: 400, teachers: 15, status: 'Active', established: 1965, budget: 220000 },
  { id: 'dept-6', name: 'Business Administration', institution: 'Pacific Arts College', head: 'Prof. Peter Drucker', courses: 7, students: 250, teachers: 10, status: 'Active', established: 2000, budget: 190000 },
  { id: 'dept-7', name: 'Electronics', institution: 'Pacific Arts College', head: 'Prof. Hedy Lamarr', courses: 5, students: 120, teachers: 6, status: 'Active', established: 2005, budget: 150000 },
  { id: 'dept-8', name: 'Mechanical Engineering', institution: 'ABC University', head: 'Prof. James Watt', courses: 7, students: 200, teachers: 9, status: 'Active', established: 1988, budget: 210000 },
];

export const courses = [
  { id: 'course-1', name: 'Data Structures & Algorithms', code: 'CS-301', department: 'Computer Science', institution: 'ABC University', credits: 4, semester: 3, enrolled: 42, maxCapacity: 50, instructor: 'Dr. Alan Turing', status: 'Active', fee: 1200 },
  { id: 'course-2', name: 'Database Management Systems', code: 'CS-302', department: 'Computer Science', institution: 'ABC University', credits: 3, semester: 3, enrolled: 38, maxCapacity: 45, instructor: 'Dr. Grace Hopper', status: 'Active', fee: 1000 },
  { id: 'course-3', name: 'Advanced Software Engineering', code: 'CS-303', department: 'Computer Science', institution: 'ABC University', credits: 4, semester: 5, enrolled: 35, maxCapacity: 40, instructor: 'Prof. Barbara Liskov', status: 'Active', fee: 1300 },
  { id: 'course-4', name: 'React Fundamentals', code: 'WD-101', department: 'Web Development', institution: 'XYZ Training Institute', credits: 2, semester: 1, enrolled: 25, maxCapacity: 30, instructor: 'Dr. Tim Berners-Lee', status: 'Active', fee: 800 },
  { id: 'course-5', name: 'Node.js Backend Development', code: 'WD-102', department: 'Web Development', institution: 'XYZ Training Institute', credits: 2, semester: 1, enrolled: 22, maxCapacity: 30, instructor: 'Prof. Ada Lovelace', status: 'Active', fee: 800 },
  { id: 'course-6', name: 'Machine Learning Foundations', code: 'DS-201', department: 'Data Science', institution: 'Global Institute of Tech', credits: 4, semester: 2, enrolled: 50, maxCapacity: 60, instructor: 'Dr. Andrew Ng', status: 'Active', fee: 1500 },
  { id: 'course-7', name: 'Linear Algebra', code: 'MATH-101', department: 'Mathematics', institution: 'Midwest State University', credits: 3, semester: 1, enrolled: 60, maxCapacity: 80, instructor: 'Dr. Donald Knuth', status: 'Active', fee: 900 },
  { id: 'course-8', name: 'Operating Systems', code: 'CS-202', department: 'Computer Science', institution: 'ABC University', credits: 3, semester: 2, enrolled: 40, maxCapacity: 45, instructor: 'Dr. Linus Torvalds', status: 'Active', fee: 1100 },
];

export const subjects = [
  { id: 'sub-1', name: 'Programming Fundamentals', code: 'PF-101', course: 'Data Structures & Algorithms', credits: 2, hours: 48, type: 'Theory', status: 'Active' },
  { id: 'sub-2', name: 'Object Oriented Programming', code: 'PF-102', course: 'Data Structures & Algorithms', credits: 2, hours: 48, type: 'Theory', status: 'Active' },
  { id: 'sub-3', name: 'SQL & Normalization', code: 'DB-201', course: 'Database Management Systems', credits: 2, hours: 36, type: 'Theory', status: 'Active' },
  { id: 'sub-4', name: 'NoSQL Databases', code: 'DB-202', course: 'Database Management Systems', credits: 1, hours: 24, type: 'Practical', status: 'Active' },
  { id: 'sub-5', name: 'Design Patterns', code: 'SE-301', course: 'Advanced Software Engineering', credits: 2, hours: 48, type: 'Theory', status: 'Active' },
  { id: 'sub-6', name: 'React Hooks & State', code: 'WD-103', course: 'React Fundamentals', credits: 1, hours: 24, type: 'Practical', status: 'Active' },
  { id: 'sub-7', name: 'REST API Design', code: 'WD-201', course: 'Node.js Backend Development', credits: 1, hours: 24, type: 'Practical', status: 'Active' },
  { id: 'sub-8', name: 'Neural Networks', code: 'DS-202', course: 'Machine Learning Foundations', credits: 2, hours: 48, type: 'Theory', status: 'Active' },
  { id: 'sub-9', name: 'Matrix Theory', code: 'MATH-102', course: 'Linear Algebra', credits: 2, hours: 36, type: 'Theory', status: 'Active' },
  { id: 'sub-10', name: 'Process Management', code: 'OS-201', course: 'Operating Systems', credits: 2, hours: 36, type: 'Theory', status: 'Active' },
];

export const semesters = [
  { id: 'sem-1', name: 'Semester 1', academicYear: '2026', startDate: '2026-01-15', endDate: '2026-05-30', status: 'Completed' },
  { id: 'sem-2', name: 'Semester 2', academicYear: '2026', startDate: '2026-06-15', endDate: '2026-10-30', status: 'Active' },
  { id: 'sem-3', name: 'Semester 3', academicYear: '2026-2027', startDate: '2026-11-15', endDate: '2027-03-30', status: 'Upcoming' },
];

export const attendanceRecords = [
  { id: 'att-1', student: 'student@edutrack.com', course: 'CS-301', date: '2026-06-24', status: 'Present', timeIn: '09:00', timeOut: '10:30', remarks: '' },
  { id: 'att-2', student: 'student@edutrack.com', course: 'CS-302', date: '2026-06-24', status: 'Present', timeIn: '11:00', timeOut: '12:30', remarks: '' },
  { id: 'att-3', student: 'student@edutrack.com', course: 'CS-301', date: '2026-06-23', status: 'Absent', timeIn: '', timeOut: '', remarks: 'Medical leave' },
  { id: 'att-4', student: 'student@edutrack.com', course: 'CS-302', date: '2026-06-23', status: 'Late', timeIn: '11:15', timeOut: '12:30', remarks: 'Traffic delay' },
  { id: 'att-5', student: 'student@edutrack.com', course: 'CS-301', date: '2026-06-22', status: 'Present', timeIn: '09:00', timeOut: '10:30', remarks: '' },
  { id: 'att-6', student: 'student@edutrack.com', course: 'CS-303', date: '2026-06-22', status: 'Leave', timeIn: '', timeOut: '', remarks: 'Family event' },
  { id: 'att-7', student: 'john@gmail.com', course: 'WD-101', date: '2026-06-24', status: 'Present', timeIn: '08:00', timeOut: '10:00', remarks: '' },
  { id: 'att-8', student: 'john@gmail.com', course: 'WD-102', date: '2026-06-24', status: 'Present', timeIn: '18:00', timeOut: '20:00', remarks: '' },
  { id: 'att-9', student: 'aisha@gmail.com', course: 'CS-301', date: '2026-06-24', status: 'Present', timeIn: '09:00', timeOut: '10:30', remarks: '' },
  { id: 'att-10', student: 'aisha@gmail.com', course: 'CS-302', date: '2026-06-24', status: 'Late', timeIn: '11:10', timeOut: '12:30', remarks: 'Bus delay' },
  { id: 'att-11', student: 'student@edutrack.com', course: 'CS-301', date: '2026-06-20', status: 'Present', timeIn: '09:00', timeOut: '10:30', remarks: '' },
  { id: 'att-12', student: 'student@edutrack.com', course: 'CS-302', date: '2026-06-20', status: 'Present', timeIn: '11:00', timeOut: '12:30', remarks: '' },
  { id: 'att-13', student: 'student@edutrack.com', course: 'CS-301', date: '2026-06-19', status: 'Present', timeIn: '09:00', timeOut: '10:30', remarks: '' },
  { id: 'att-14', student: 'student@edutrack.com', course: 'CS-302', date: '2026-06-19', status: 'Present', timeIn: '11:00', timeOut: '12:30', remarks: '' },
  { id: 'att-15', student: 'student@edutrack.com', course: 'CS-301', date: '2026-06-18', status: 'Absent', timeIn: '', timeOut: '', remarks: '' },
];

export const exams = [
  { id: 'exam-1', name: 'Algorithms Midterm', course: 'CS-301', type: 'Midterm', date: '2026-07-15', time: '09:00 - 11:00', duration: 120, totalMarks: 100, passingMarks: 40, venue: 'Hall A', status: 'Upcoming', instructions: 'Bring calculator. No mobile phones allowed.' },
  { id: 'exam-2', name: 'DBMS Practical', course: 'CS-302', type: 'Practical', date: '2026-07-18', time: '14:00 - 16:00', duration: 120, totalMarks: 50, passingMarks: 20, venue: 'Lab 3', status: 'Upcoming', instructions: 'Bring laptop. SQL queries required.' },
  { id: 'exam-3', name: 'Software Design Exam', course: 'CS-303', type: 'Final', date: '2026-07-22', time: '09:00 - 12:00', duration: 180, totalMarks: 100, passingMarks: 40, venue: 'Hall B', status: 'Upcoming', instructions: 'Open book exam. Bring textbook.' },
  { id: 'exam-4', name: 'React Basics Quiz', course: 'WD-101', type: 'Quiz', date: '2026-07-10', time: '10:00 - 10:45', duration: 45, totalMarks: 25, passingMarks: 10, venue: 'Online', status: 'Upcoming', instructions: 'Google Forms quiz. One attempt only.' },
  { id: 'exam-5', name: 'Algorithms Final', course: 'CS-301', type: 'Final', date: '2026-05-20', time: '09:00 - 12:00', duration: 180, totalMarks: 100, passingMarks: 40, venue: 'Hall A', status: 'Completed', instructions: '' },
  { id: 'exam-6', name: 'DBMS Midterm', course: 'CS-302', type: 'Midterm', date: '2026-05-15', time: '11:00 - 13:00', duration: 120, totalMarks: 50, passingMarks: 20, venue: 'Hall C', status: 'Completed', instructions: '' },
];

export const examResults = [
  { id: 'er-1', student: 'student@edutrack.com', exam: 'exam-5', marks: 92, totalMarks: 100, grade: 'A+', gradePoint: 4.0, remarks: 'Excellent performance' },
  { id: 'er-2', student: 'student@edutrack.com', exam: 'exam-6', marks: 44, totalMarks: 50, grade: 'A', gradePoint: 3.7, remarks: 'Good work' },
  { id: 'er-3', student: 'john@gmail.com', exam: 'exam-5', marks: 78, totalMarks: 100, grade: 'A-', gradePoint: 3.3, remarks: 'Good effort' },
  { id: 'er-4', student: 'john@gmail.com', exam: 'exam-6', marks: 38, totalMarks: 50, grade: 'B+', gradePoint: 3.0, remarks: 'Needs improvement in normalization' },
  { id: 'er-5', student: 'aisha@gmail.com', exam: 'exam-5', marks: 85, totalMarks: 100, grade: 'A', gradePoint: 3.7, remarks: 'Strong analytical skills' },
  { id: 'er-6', student: 'aisha@gmail.com', exam: 'exam-6', marks: 42, totalMarks: 50, grade: 'A-', gradePoint: 3.3, remarks: 'Good understanding' },
];

export const notifications = [
  { id: 'notif-1', title: 'New Student Registration', message: 'A new student has registered and is pending approval.', type: 'info', read: false, date: '2026-06-25 09:30', category: 'student' },
  { id: 'notif-2', title: 'Exam Schedule Published', message: 'The midterm exam schedule for Semester 2 has been published.', type: 'success', read: false, date: '2026-06-24 14:00', category: 'exam' },
  { id: 'notif-3', title: 'Assignment Deadline Tomorrow', message: 'React State Management assignment is due tomorrow at 11:59 PM.', type: 'warning', read: false, date: '2026-06-24 10:00', category: 'assignment' },
  { id: 'notif-4', title: 'System Maintenance', message: 'Scheduled maintenance on July 5th from 2:00 AM to 4:00 AM.', type: 'info', read: true, date: '2026-06-23 08:00', category: 'system' },
  { id: 'notif-5', title: 'Attendance Updated', message: 'Your attendance for CS-301 has been updated for today.', type: 'success', read: true, date: '2026-06-23 16:00', category: 'attendance' },
  { id: 'notif-6', title: 'New Announcement', message: 'Summer semester registration is now open. Deadline: July 15th.', type: 'info', read: false, date: '2026-06-22 12:00', category: 'announcement' },
  { id: 'notif-7', title: 'Grade Published', message: 'Your Algorithms Final exam results have been published.', type: 'success', read: true, date: '2026-06-20 11:00', category: 'exam' },
  { id: 'notif-8', title: 'Assignment Graded', message: 'Your React Component Library assignment has been graded.', type: 'success', read: false, date: '2026-06-19 15:30', category: 'assignment' },
];

export const calendarEvents = [
  { id: 'cal-1', title: 'Algorithms Midterm', date: '2026-07-15', time: '09:00', type: 'exam', color: 'violet' },
  { id: 'cal-2', title: 'DBMS Practical', date: '2026-07-18', time: '14:00', type: 'exam', color: 'blue' },
  { id: 'cal-3', title: 'React Assignment Due', date: '2026-06-28', time: '23:59', type: 'assignment', color: 'orange' },
  { id: 'cal-4', title: 'Independence Day Holiday', date: '2026-07-04', time: 'All Day', type: 'holiday', color: 'emerald' },
  { id: 'cal-5', title: 'Faculty Meeting', date: '2026-07-01', time: '10:00', type: 'meeting', color: 'cyan' },
  { id: 'cal-6', title: 'Software Design Exam', date: '2026-07-22', time: '09:00', type: 'exam', color: 'violet' },
  { id: 'cal-7', title: 'Student Birthday: John Doe', date: '2026-07-08', time: 'All Day', type: 'birthday', color: 'rose' },
  { id: 'cal-8', title: 'System Maintenance', date: '2026-07-05', time: '02:00', type: 'system', color: 'orange' },
  { id: 'cal-9', title: 'React Quiz', date: '2026-07-10', time: '10:00', type: 'exam', color: 'violet' },
  { id: 'cal-10', title: 'Semester 2 Ends', date: '2026-10-30', time: 'All Day', type: 'academic', color: 'blue' },
];

export const messages = [
  { id: 'msg-1', from: 'Dr. Alan Turing', to: 'student@edutrack.com', subject: 'Algorithms Assignment Extension', body: 'Due to the holiday on July 4th, I have extended the deadline for Assignment 3 by 3 days.', date: '2026-06-24 16:00', read: false, category: 'teacher' },
  { id: 'msg-2', from: 'Admin User', to: 'all', subject: 'Platform Update v2.5', body: 'We have released a major update with new features including bulk CSV imports and enhanced reporting.', date: '2026-06-23 10:00', read: true, category: 'admin' },
  { id: 'msg-3', from: 'Dr. Grace Hopper', to: 'student@edutrack.com', subject: 'DBMS Lab Session Reminder', body: 'Reminder: Tomorrow\'s DBMS practical session will be held in Lab 3. Please bring your laptops.', date: '2026-06-22 14:30', read: true, category: 'teacher' },
  { id: 'msg-4', from: 'student@edutrack.com', to: 'Dr. Alan Turing', subject: 'Re: Algorithms Assignment Extension', body: 'Thank you for the extension, Professor. I will submit by the new deadline.', date: '2026-06-24 17:00', read: true, category: 'student' },
  { id: 'msg-5', from: 'System', to: 'student@edutrack.com', subject: 'Weekly Attendance Report', body: 'Your attendance report for the week of June 18-24 has been generated. Overall: 92%.', date: '2026-06-24 18:00', read: false, category: 'system' },
];

export const announcementsFull = [
  { id: 'ann-1', title: 'Summer Semester Registration Open', description: 'All institutions can now register students for the summer semester. Deadline is July 15th. Please ensure all prerequisite checks are completed before enrollment.', date: '2026-06-25', priority: 'high', pinned: true, category: 'Academic', author: 'Admin User', readBy: 847 },
  { id: 'ann-2', title: 'Platform Update v2.5 Released', description: 'New features include bulk CSV imports, enhanced reporting dashboard, improved notification system, and calendar integration.', date: '2026-06-24', priority: 'high', pinned: true, category: 'System', author: 'Admin User', readBy: 1200 },
  { id: 'ann-3', title: 'Independence Day Holiday', description: 'The campus will remain closed on July 4th for Independence Day. Regular classes will resume on July 5th.', date: '2026-06-22', priority: 'medium', pinned: false, category: 'Holiday', author: 'Admin User', readBy: 650 },
  { id: 'ann-4', title: 'Midterm Exam Schedule Published', description: 'The midterm examination schedule for Semester 2 has been published. Please check your respective institution dashboards for detailed timetables.', date: '2026-06-20', priority: 'high', pinned: false, category: 'Exam', author: 'Admin User', readBy: 920 },
  { id: 'ann-5', title: 'Faculty Development Workshop', description: 'A two-day workshop on "AI in Education" will be conducted on July 10-11. Faculty members are encouraged to register.', date: '2026-06-18', priority: 'low', pinned: false, category: 'Workshop', author: 'Dr. Alan Turing', readBy: 180 },
];

export const studentTimeline = [
  { id: 'tl-1', type: 'enrollment', message: 'Enrolled in CS-301: Data Structures & Algorithms', date: '2026-06-15 09:00', icon: 'book' },
  { id: 'tl-2', type: 'assignment', message: 'Submitted Assignment 2: SQL Normalization (Score: 95/100)', date: '2026-06-20 23:45', icon: 'check' },
  { id: 'tl-3', type: 'attendance', message: 'Marked absent for CS-301 on June 23', date: '2026-06-23 09:00', icon: 'x' },
  { id: 'tl-4', type: 'grade', message: 'Algorithms Final Results published: A+ (92/100)', date: '2026-06-20 11:00', icon: 'award' },
  { id: 'tl-5', type: 'payment', message: 'Fee payment received: $1,200 for CS-301', date: '2026-06-10 14:00', icon: 'dollar' },
  { id: 'tl-6', type: 'profile', message: 'Profile updated: Phone number changed', date: '2026-06-18 10:30', icon: 'edit' },
];

export const teacherTimetable = [
  { id: 'tt-1', day: 'Monday', time: '09:00 - 10:30', course: 'CS-301', subject: 'Data Structures', room: 'Hall A', type: 'Theory' },
  { id: 'tt-2', day: 'Monday', time: '14:00 - 15:30', course: 'CS-202', subject: 'Operating Systems', room: 'Hall B', type: 'Theory' },
  { id: 'tt-3', day: 'Tuesday', time: '10:00 - 12:00', course: 'CS-301', subject: 'DSA Lab', room: 'Lab 2', type: 'Practical' },
  { id: 'tt-4', day: 'Tuesday', time: '14:00 - 15:30', course: 'CS-303', subject: 'Software Engineering', room: 'Hall A', type: 'Theory' },
  { id: 'tt-5', day: 'Wednesday', time: '09:00 - 10:30', course: 'CS-301', subject: 'Data Structures', room: 'Hall A', type: 'Theory' },
  { id: 'tt-6', day: 'Thursday', time: '10:00 - 12:00', course: 'CS-202', subject: 'OS Lab', room: 'Lab 1', type: 'Practical' },
  { id: 'tt-7', day: 'Thursday', time: '14:00 - 15:30', course: 'CS-303', subject: 'SE Tutorial', room: 'Room 204', type: 'Tutorial' },
  { id: 'tt-8', day: 'Friday', time: '09:00 - 10:30', course: 'CS-301', subject: 'Data Structures', room: 'Hall A', type: 'Theory' },
  { id: 'tt-9', day: 'Friday', time: '11:00 - 12:30', course: 'CS-302', subject: 'DBMS', room: 'Hall C', type: 'Theory' },
];

export const settingsData = {
  general: {
    platformName: 'EduTrack',
    supportEmail: 'support@edutrack.com',
    timezone: 'America/New_York',
    language: 'English',
    dateFormat: 'MM/DD/YYYY',
  },
  notifications: {
    emailNotifications: true,
    pushNotifications: true,
    smsNotifications: false,
    weeklyDigest: true,
    examAlerts: true,
    assignmentReminders: true,
    attendanceAlerts: true,
  },
  security: {
    twoFactorAuth: false,
    sessionTimeout: 30,
    passwordPolicy: 'strong',
    loginAttempts: 5,
    ipWhitelist: false,
  },
  appearance: {
    theme: 'light',
    sidebarCollapsed: false,
    compactMode: false,
    showAvatars: true,
  },
};

export const studentResults = [
  { id: 'res-1', student: 'student@edutrack.com', course: 'CS-301', exam: 'Algorithms Final', marks: 92, totalMarks: 100, grade: 'A+', gradePoint: 4.0, date: '2026-05-20', remarks: 'Excellent performance' },
  { id: 'res-2', student: 'student@edutrack.com', course: 'CS-302', exam: 'DBMS Midterm', marks: 44, totalMarks: 50, grade: 'A', gradePoint: 3.7, date: '2026-05-15', remarks: 'Good work' },
  { id: 'res-3', student: 'john@gmail.com', course: 'CS-301', exam: 'Algorithms Final', marks: 78, totalMarks: 100, grade: 'A-', gradePoint: 3.3, date: '2026-05-20', remarks: 'Good effort' },
  { id: 'res-4', student: 'john@gmail.com', course: 'CS-302', exam: 'DBMS Midterm', marks: 38, totalMarks: 50, grade: 'B+', gradePoint: 3.0, date: '2026-05-15', remarks: 'Needs improvement in normalization' },
  { id: 'res-5', student: 'aisha@gmail.com', course: 'CS-301', exam: 'Algorithms Final', marks: 85, totalMarks: 100, grade: 'A', gradePoint: 3.7, date: '2026-05-20', remarks: 'Strong analytical skills' },
  { id: 'res-6', student: 'aisha@gmail.com', course: 'CS-302', exam: 'DBMS Midterm', marks: 42, totalMarks: 50, grade: 'A-', gradePoint: 3.3, date: '2026-05-15', remarks: 'Good understanding' },
];

export const studentAttendance = [
  { id: 'sa-1', student: 'student@edutrack.com', course: 'CS-301', totalClasses: 24, present: 21, absent: 2, late: 1, percentage: 87.5 },
  { id: 'sa-2', student: 'student@edutrack.com', course: 'CS-302', totalClasses: 20, present: 18, absent: 1, late: 1, percentage: 90.0 },
  { id: 'sa-3', student: 'john@gmail.com', course: 'WD-101', totalClasses: 18, present: 17, absent: 1, late: 0, percentage: 94.4 },
  { id: 'sa-4', student: 'aisha@gmail.com', course: 'CS-301', totalClasses: 24, present: 22, absent: 1, late: 1, percentage: 91.7 },
  { id: 'sa-5', student: 'aisha@gmail.com', course: 'CS-302', totalClasses: 20, present: 19, absent: 0, late: 1, percentage: 95.0 },
];
