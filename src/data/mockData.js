export const institutions = [
  {
    id: 'abc-university',
    name: 'ABC University',
    location: 'San Francisco, CA',
    students: 1240,
    teachers: 86,
    departments: 12,
    established: 1985,
    rating: 4.8,
    status: 'Active',
    color: '#6d28d9',
  },
  {
    id: 'xyz-training',
    name: 'XYZ Training Institute',
    location: 'Austin, TX',
    students: 560,
    teachers: 32,
    departments: 6,
    established: 2010,
    rating: 4.6,
    status: 'Active',
    color: '#2563eb',
  },
  {
    id: 'global-tech',
    name: 'Global Institute of Tech',
    location: 'New York, NY',
    students: 890,
    teachers: 54,
    departments: 9,
    established: 2002,
    rating: 4.5,
    status: 'Active',
    color: '#059669',
  },
  {
    id: 'pacific-arts',
    name: 'Pacific Arts College',
    location: 'Los Angeles, CA',
    students: 420,
    teachers: 28,
    departments: 5,
    established: 2015,
    rating: 4.3,
    status: 'Active',
    color: '#ea580c',
  },
  {
    id: 'midwest-state',
    name: 'Midwest State University',
    location: 'Chicago, IL',
    students: 2100,
    teachers: 120,
    departments: 18,
    established: 1962,
    rating: 4.7,
    status: 'Active',
    color: '#0891b2',
  },
];

export const teachers = [
  { id: 1, name: 'Dr. Alan Turing', email: 'alan.turing@abc.edu', subject: 'Computer Science', department: 'Engineering', institution: 'ABC University', experience: '15 years', status: 'Active', rating: 4.9, students: 120 },
  { id: 2, name: 'Dr. Grace Hopper', email: 'grace.hopper@abc.edu', subject: 'Database Systems', department: 'Engineering', institution: 'ABC University', experience: '12 years', status: 'Active', rating: 4.8, students: 95 },
  { id: 3, name: 'Prof. Barbara Liskov', email: 'barbara.liskov@abc.edu', subject: 'Software Engineering', department: 'Engineering', institution: 'ABC University', experience: '20 years', status: 'Active', rating: 4.7, students: 88 },
  { id: 4, name: 'Dr. Tim Berners-Lee', email: 'tim.berners@xyz.edu', subject: 'Web Technologies', department: 'IT', institution: 'XYZ Training Institute', experience: '10 years', status: 'Active', rating: 4.6, students: 75 },
  { id: 5, name: 'Prof. Ada Lovelace', email: 'ada.lovelace@xyz.edu', subject: 'Programming Fundamentals', department: 'IT', institution: 'XYZ Training Institute', experience: '8 years', status: 'Active', rating: 4.9, students: 110 },
  { id: 6, name: 'Dr. Linus Torvalds', email: 'linus.torvalds@global.edu', subject: 'Operating Systems', department: 'Computer Science', institution: 'Global Institute of Tech', experience: '14 years', status: 'Active', rating: 4.7, students: 82 },
  { id: 7, name: 'Prof. Margaret Hamilton', email: 'margaret.hamilton@global.edu', subject: 'Systems Design', department: 'Computer Science', institution: 'Global Institute of Tech', experience: '18 years', status: 'Active', rating: 4.8, students: 65 },
  { id: 8, name: 'Dr. Donald Knuth', email: 'donald.knuth@midwest.edu', subject: 'Algorithms', department: 'Mathematics', institution: 'Midwest State University', experience: '25 years', status: 'Active', rating: 4.9, students: 140 },
  { id: 9, name: 'Prof. Hedy Lamarr', email: 'hedy.lamarr@pacific.edu', subject: 'Communication Systems', department: 'Electronics', institution: 'Pacific Arts College', experience: '9 years', status: 'On Leave', rating: 4.5, students: 55 },
  { id: 10, name: 'Dr. Katherine Johnson', email: 'katherine.johnson@midwest.edu', subject: 'Applied Mathematics', department: 'Mathematics', institution: 'Midwest State University', experience: '22 years', status: 'Active', rating: 4.9, students: 105 },
];

export const classes = [
  { id: 1, name: 'Computer Science Year 2', section: 'A', institution: 'ABC University', department: 'Computer Science', teacher: 'Dr. Alan Turing', students: 42, schedule: 'Mon-Fri 9:00 AM', semester: 3, status: 'Active' },
  { id: 2, name: 'Computer Science Year 2', section: 'B', institution: 'ABC University', department: 'Computer Science', teacher: 'Dr. Grace Hopper', students: 38, schedule: 'Mon-Fri 10:30 AM', semester: 3, status: 'Active' },
  { id: 3, name: 'React Bootcamp', section: 'Morning', institution: 'XYZ Training Institute', department: 'Web Development', teacher: 'Dr. Tim Berners-Lee', students: 25, schedule: 'Mon-Wed-Fri 8:00 AM', semester: 1, status: 'Active' },
  { id: 4, name: 'React Bootcamp', section: 'Evening', institution: 'XYZ Training Institute', department: 'Web Development', teacher: 'Prof. Ada Lovelace', students: 30, schedule: 'Mon-Wed-Fri 6:00 PM', semester: 1, status: 'Active' },
  { id: 5, name: 'Data Science Year 1', section: 'A', institution: 'Global Institute of Tech', department: 'Data Science', teacher: 'Dr. Linus Torvalds', students: 50, schedule: 'Tue-Thu 1:00 PM', semester: 1, status: 'Active' },
  { id: 6, name: 'Software Engineering Year 3', section: 'A', institution: 'ABC University', department: 'Engineering', teacher: 'Prof. Barbara Liskov', students: 35, schedule: 'Mon-Wed 2:00 PM', semester: 5, status: 'Active' },
  { id: 7, name: 'Mathematics Foundation', section: 'C', institution: 'Midwest State University', department: 'Mathematics', teacher: 'Dr. Donald Knuth', students: 60, schedule: 'Mon-Fri 11:00 AM', semester: 1, status: 'Active' },
  { id: 8, name: 'Electronics Year 2', section: 'B', institution: 'Pacific Arts College', department: 'Electronics', teacher: 'Prof. Hedy Lamarr', students: 28, schedule: 'Tue-Thu 10:00 AM', semester: 3, status: 'Inactive' },
];

export const recentActivities = [
  { id: 1, type: 'approval', message: 'Student registration approved for john@gmail.com', time: '2 minutes ago', icon: 'check' },
  { id: 2, type: 'assignment', message: 'New class assignment created for CS Year 2', time: '15 minutes ago', icon: 'book' },
  { id: 3, type: 'rejection', message: 'Pending review for aisha@gmail.com at ABC University', time: '1 hour ago', icon: 'x' },
  { id: 4, type: 'update', message: 'Teacher profile updated: Dr. Alan Turing', time: '2 hours ago', icon: 'edit' },
  { id: 5, type: 'announcement', message: 'New announcement published for Midwest State University', time: '3 hours ago', icon: 'bell' },
  { id: 6, type: 'login', message: 'Admin login detected from new device', time: '5 hours ago', icon: 'shield' },
];

export const upcomingEvents = [
  { id: 1, title: 'System Maintenance Window', date: 'Jul 05, 2026', type: 'System', color: 'violet' },
  { id: 2, title: 'ABC University Audit', date: 'Jul 12, 2026', type: 'Compliance', color: 'blue' },
  { id: 3, title: 'Admin Quarterly Briefing', date: 'Jul 20, 2026', type: 'Meeting', color: 'orange' },
  { id: 4, title: 'New Semester Onboarding', date: 'Aug 01, 2026', type: 'Academic', color: 'emerald' },
  { id: 5, title: 'Teacher Certification Review', date: 'Aug 15, 2026', type: 'Review', color: 'blue' },
];

export const announcements = [
  { id: 1, title: 'Platform Update v2.4 Released', description: 'New features include bulk CSV imports, enhanced reporting, and improved notification system.', date: 'Jun 24, 2026', priority: 'high' },
  { id: 2, title: 'Summer Semester Registration Open', description: 'All institutions can now register students for the summer semester. Deadline is July 15th.', date: 'Jun 22, 2026', priority: 'medium' },
  { id: 3, title: 'Security Patch Applied', description: 'We have applied critical security updates. No downtime expected. Please verify your session tokens.', date: 'Jun 20, 2026', priority: 'low' },
];

export const studentResults = [
  { id: 1, course: 'Design and Analysis of Algorithms', code: 'CS-301', credits: 4, grade: 'A+', points: 4.0, semester: 3, institution: 'ABC University' },
  { id: 2, course: 'Database Management Systems', code: 'CS-302', credits: 3, grade: 'A-', points: 3.7, semester: 3, institution: 'ABC University' },
  { id: 3, course: 'Advanced Software Engineering', code: 'CS-303', credits: 4, grade: 'A+', points: 4.0, semester: 3, institution: 'ABC University' },
  { id: 4, course: 'Data Structures', code: 'CS-201', credits: 3, grade: 'B+', points: 3.3, semester: 2, institution: 'ABC University' },
  { id: 5, course: 'Operating Systems', code: 'CS-202', credits: 3, grade: 'A', points: 4.0, semester: 2, institution: 'ABC University' },
  { id: 6, course: 'React Fundamentals', code: 'WD-101', credits: 2, grade: 'A+', points: 4.0, semester: 1, institution: 'XYZ Training Institute' },
  { id: 7, course: 'Node.js Backend', code: 'WD-102', credits: 2, grade: 'A', points: 4.0, semester: 1, institution: 'XYZ Training Institute' },
];

export const studentAttendance = [
  { id: 1, course: 'Design and Analysis of Algorithms', code: 'CS-301', present: 28, total: 30, percentage: 93.3, status: 'Good' },
  { id: 2, course: 'Database Management Systems', code: 'CS-302', present: 29, total: 30, percentage: 96.6, status: 'Excellent' },
  { id: 3, course: 'Advanced Software Engineering', code: 'CS-303', present: 27, total: 30, percentage: 90.0, status: 'Good' },
  { id: 4, course: 'React Fundamentals', code: 'WD-101', present: 19, total: 20, percentage: 95.0, status: 'Excellent' },
  { id: 5, course: 'Node.js Backend', code: 'WD-102', present: 18, total: 20, percentage: 90.0, status: 'Good' },
];

export const studentAssignments = [
  { id: 1, title: 'Dynamic Programming Problem Set', course: 'Design and Analysis of Algorithms', code: 'CS-301', dueDate: 'Jun 28, 2026', status: 'Pending', description: 'Solve knapsack and longest common subsequence problems.', maxScore: 100 },
  { id: 2, title: 'SQL Normalization Exercise', course: 'Database Management Systems', code: 'CS-302', dueDate: 'Jun 25, 2026', status: 'Submitted', description: 'Normalize relation schemas up to BCNF and write SQL queries.', maxScore: 100, score: 95 },
  { id: 3, title: 'Design Patterns Report', course: 'Advanced Software Engineering', code: 'CS-303', dueDate: 'Jul 02, 2026', status: 'Pending', description: 'Write a comprehensive report on 5 creational design patterns.', maxScore: 50 },
  { id: 4, title: 'React Component Library', course: 'React Fundamentals', code: 'WD-101', dueDate: 'Jun 20, 2026', status: 'Graded', description: 'Build a reusable component library with Storybook documentation.', maxScore: 100, score: 98 },
  { id: 5, title: 'REST API Project', course: 'Node.js Backend', code: 'WD-102', dueDate: 'Jun 30, 2026', status: 'Pending', description: 'Create a full CRUD API with authentication and rate limiting.', maxScore: 100 },
  { id: 6, title: 'Algorithm Complexity Analysis', course: 'Design and Analysis of Algorithms', code: 'CS-301', dueDate: 'Jun 15, 2026', status: 'Graded', description: 'Analyze time and space complexity of 10 sorting algorithms.', maxScore: 50, score: 47 },
];

export const monthlyStats = [
  { month: 'Jan', students: 120, teachers: 8, classes: 15 },
  { month: 'Feb', students: 145, teachers: 10, classes: 18 },
  { month: 'Mar', students: 180, teachers: 12, classes: 22 },
  { month: 'Apr', students: 210, teachers: 14, classes: 25 },
  { month: 'May', students: 260, teachers: 18, classes: 30 },
  { month: 'Jun', students: 310, teachers: 22, classes: 35 },
];
