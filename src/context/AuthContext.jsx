import { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);
const AUTH_STORAGE_KEY = 'edutrack-auth';
const USERS_STORAGE_KEY = 'edutrack-users';
const ASSIGNMENTS_STORAGE_KEY = 'edutrack-assignments';

const createDefaultUsers = () => [
  { name: 'Admin User', email: 'admin@edutrack.com', password: 'admin123', role: 'admin' },
  { name: 'Student User', email: 'student@edutrack.com', password: 'student123', role: 'student' },
  { name: 'John Doe', email: 'john@gmail.com', password: 'john123', role: 'student' },
  { name: 'Aisha Khan', email: 'aisha@gmail.com', password: 'aisha123', role: 'student' },
];

const createDefaultStudentAssignments = () => [
  {
    email: 'student@edutrack.com',
    institution: 'ABC University',
    school: 'School of Engineering',
    department: 'Computer Science',
    className: 'Year 2',
    section: 'B',
    academicYear: '2026',
    rollNumber: 'CS-204',
    status: 'Approved'
  },
  {
    email: 'john@gmail.com',
    institution: 'XYZ Training Institute',
    school: 'Bootcamp Division',
    department: 'Web Development',
    className: 'React Bootcamp',
    section: 'Evening',
    academicYear: '2026',
    rollNumber: 'RB-09',
    status: 'Approved'
  },
  {
    email: 'student@edutrack.com',
    institution: 'XYZ Training Institute',
    school: 'Bootcamp Division',
    department: 'Web Development',
    className: 'React Bootcamp',
    section: 'Morning',
    academicYear: '2026',
    rollNumber: 'RB-10',
    status: 'Approved'
  },
  {
    email: 'aisha@gmail.com',
    institution: 'ABC University',
    school: 'School of Engineering',
    department: 'Computer Science',
    className: 'Year 2',
    section: 'A',
    academicYear: '2026',
    rollNumber: 'CS-201',
    status: 'Pending'
  }
];

const readStoredUsers = () => {
  if (typeof window === 'undefined') {
    return createDefaultUsers();
  }

  try {
    const storedUsers = window.localStorage.getItem(USERS_STORAGE_KEY);
    if (!storedUsers) {
      return createDefaultUsers();
    }

    const parsedUsers = JSON.parse(storedUsers);
    return Array.isArray(parsedUsers) && parsedUsers.length > 0 ? parsedUsers : createDefaultUsers();
  } catch {
    return createDefaultUsers();
  }
};

const readStoredAssignments = () => {
  if (typeof window === 'undefined') {
    return createDefaultStudentAssignments();
  }

  try {
    const stored = window.localStorage.getItem(ASSIGNMENTS_STORAGE_KEY);
    if (!stored) {
      return createDefaultStudentAssignments();
    }
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : createDefaultStudentAssignments();
  } catch {
    return createDefaultStudentAssignments();
  }
};

const getInitialAuthState = () => {
  if (typeof window === 'undefined') {
    return { isAuthenticated: false, user: null, isReady: false };
  }

  try {
    const storedAuth = window.localStorage.getItem(AUTH_STORAGE_KEY);
    if (!storedAuth) {
      return { isAuthenticated: false, user: null, isReady: false };
    }

    const parsedAuth = JSON.parse(storedAuth);
    return {
      isAuthenticated: Boolean(parsedAuth?.isAuthenticated),
      user: parsedAuth?.user ?? null,
      isReady: true,
    };
  } catch {
    return { isAuthenticated: false, user: null, isReady: false };
  }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getInitialAuthState().user);
  const [isAuthenticated, setIsAuthenticated] = useState(() => getInitialAuthState().isAuthenticated);
  const [isReady, setIsReady] = useState(() => getInitialAuthState().isReady);
  const [users, setUsers] = useState(readStoredUsers);
  const [assignments, setAssignments] = useState(readStoredAssignments);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const storedAuth = window.localStorage.getItem(AUTH_STORAGE_KEY);
    if (!storedAuth) {
      setIsReady(true);
      return;
    }

    try {
      const parsedAuth = JSON.parse(storedAuth);
      setUser(parsedAuth?.user ?? null);
      setIsAuthenticated(Boolean(parsedAuth?.isAuthenticated));
    } catch {
      setUser(null);
      setIsAuthenticated(false);
    } finally {
      setIsReady(true);
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !isReady) {
      return;
    }

    window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({ isAuthenticated, user }));
  }, [isAuthenticated, user, isReady]);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    window.localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    window.localStorage.setItem(ASSIGNMENTS_STORAGE_KEY, JSON.stringify(assignments));
  }, [assignments]);

  const login = (email, password) => {
    const normalizedEmail = email.trim().toLowerCase();
    const trimmedPassword = password.trim();

    if (!normalizedEmail || !trimmedPassword) {
      return { success: false, message: 'Please enter your email and password.' };
    }

    const matchedUser = users.find(
      (storedUser) => storedUser.email.toLowerCase() === normalizedEmail && storedUser.password === trimmedPassword,
    );

    if (!matchedUser) {
      return { success: false, message: 'Invalid email or password. Please try again.' };
    }

    setUser(matchedUser);
    setIsAuthenticated(true);

    return {
      success: true,
      message: matchedUser.role === 'admin' ? 'Welcome back, Admin!' : 'Welcome back, Student!',
    };
  };

  const register = ({ name, email, password, role = 'student' }) => {
    const trimmedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();
    const trimmedPassword = password.trim();

    if (!trimmedName || !normalizedEmail || !trimmedPassword) {
      return { success: false, message: 'Please complete all required fields.' };
    }

    const emailExists = users.some((storedUser) => storedUser.email.toLowerCase() === normalizedEmail);
    if (emailExists) {
      return { success: false, message: 'An account with this email already exists.' };
    }

    const newUser = {
      name: trimmedName,
      email: normalizedEmail,
      password: trimmedPassword,
      role,
    };

    setUsers((previousUsers) => [...previousUsers, newUser]);
    setUser(newUser);
    setIsAuthenticated(true);

    return {
      success: true,
      message: `Welcome aboard, ${trimmedName.split(' ')[0] || 'there'}!`,
    };
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  };

  // Add or update student assignment (Admin functionality)
  const assignStudentProperties = (email, updates) => {
    const normalizedEmail = email.trim().toLowerCase();
    
    // Check if user exists. If not, create a placeholder user in the list
    const userExists = users.some(u => u.email.toLowerCase() === normalizedEmail);
    if (!userExists) {
      const parts = normalizedEmail.split('@');
      const namePart = parts[0];
      const fallbackName = namePart.charAt(0).toUpperCase() + namePart.slice(1);
      
      const newMockStudent = {
        name: fallbackName,
        email: normalizedEmail,
        password: 'student123', // Default credentials
        role: 'student'
      };
      setUsers(prev => [...prev, newMockStudent]);
    }

    setAssignments(prev => {
      // Find if this student already has an assignment for the specific institution
      const existsIndex = prev.findIndex(
        a => a.email.toLowerCase() === normalizedEmail && a.institution === updates.institution
      );

      if (existsIndex > -1) {
        // Update existing assignment
        const updated = [...prev];
        updated[existsIndex] = {
          ...updated[existsIndex],
          ...updates,
          email: normalizedEmail
        };
        return updated;
      } else {
        // Create new assignment
        return [
          ...prev,
          {
            email: normalizedEmail,
            ...updates
          }
        ];
      }
    });

    return { success: true, message: 'Student details assigned successfully.' };
  };

  // Update status directly (e.g. Approve, Reject, Deactivate)
  const updateStudentStatus = (email, institution, status) => {
    setAssignments(prev => {
      return prev.map(a => {
        if (a.email.toLowerCase() === email.toLowerCase() && a.institution === institution) {
          return { ...a, status };
        }
        return a;
      });
    });
  };

  const value = {
    user,
    isAuthenticated,
    isReady,
    login,
    logout,
    register,
    users,
    assignments,
    assignStudentProperties,
    updateStudentStatus,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
}

