/**
 * @fileoverview Authentication service for user login, registration, and profile management.
 * @description Mock implementation using localStorage. Replace BASE_URL with real API endpoints.
 */

const BASE_URL = '/api/auth';
const AUTH_STORAGE_KEY = 'edutrack-auth';
const USERS_STORAGE_KEY = 'edutrack-users';

const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

const defaultUsers = [
  { name: 'Admin User', email: 'admin@edutrack.com', password: 'admin123', role: 'admin' },
  { name: 'Student User', email: 'student@edutrack.com', password: 'student123', role: 'student' },
  { name: 'John Doe', email: 'john@gmail.com', password: 'john123', role: 'student' },
  { name: 'Aisha Khan', email: 'aisha@gmail.com', password: 'aisha123', role: 'student' },
];

const readStoredUsers = () => {
  if (typeof window === 'undefined') return defaultUsers;
  try {
    const stored = window.localStorage.getItem(USERS_STORAGE_KEY);
    if (!stored) return defaultUsers;
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : defaultUsers;
  } catch {
    return defaultUsers;
  }
};

const writeStoredUsers = (users) => {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  }
};

const readStoredAuth = () => {
  if (typeof window === 'undefined') return null;
  try {
    const stored = window.localStorage.getItem(AUTH_STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
};

const writeStoredAuth = (auth) => {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(auth));
  }
};

/**
 * Authenticate a user with email and password.
 * @param {string} email
 * @param {string} password
 * @returns {Promise<{success: boolean, message: string, user?: object}>}
 */
export async function login(email, password) {
  await delay();
  const normalizedEmail = email.trim().toLowerCase();
  const trimmedPassword = password.trim();

  if (!normalizedEmail || !trimmedPassword) {
    return { success: false, message: 'Please enter your email and password.' };
  }

  const users = readStoredUsers();
  const matchedUser = users.find(
    (u) => u.email.toLowerCase() === normalizedEmail && u.password === trimmedPassword,
  );

  if (!matchedUser) {
    return { success: false, message: 'Invalid email or password. Please try again.' };
  }

  const { password: _, ...userWithoutPassword } = matchedUser;
  writeStoredAuth({ isAuthenticated: true, user: userWithoutPassword });

  return {
    success: true,
    message: matchedUser.role === 'admin' ? 'Welcome back, Admin!' : 'Welcome back, Student!',
    user: userWithoutPassword,
  };
}

/**
 * Register a new user account.
 * @param {{ name: string, email: string, password: string, role?: string }} userData
 * @returns {Promise<{success: boolean, message: string, user?: object}>}
 */
export async function register({ name, email, password, role = 'student' }) {
  await delay();
  const trimmedName = name.trim();
  const normalizedEmail = email.trim().toLowerCase();
  const trimmedPassword = password.trim();

  if (!trimmedName || !normalizedEmail || !trimmedPassword) {
    return { success: false, message: 'Please complete all required fields.' };
  }

  const users = readStoredUsers();
  if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
    return { success: false, message: 'An account with this email already exists.' };
  }

  const newUser = { name: trimmedName, email: normalizedEmail, password: trimmedPassword, role };
  writeStoredUsers([...users, newUser]);

  const { password: _, ...userWithoutPassword } = newUser;
  writeStoredAuth({ isAuthenticated: true, user: userWithoutPassword });

  return {
    success: true,
    message: `Welcome aboard, ${trimmedName.split(' ')[0] || 'there'}!`,
    user: userWithoutPassword,
  };
}

/**
 * Log out the current user and clear stored auth.
 * @returns {Promise<{success: boolean}>}
 */
export async function logout() {
  await delay(100);
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(AUTH_STORAGE_KEY);
  }
  return { success: true };
}

/**
 * Get the currently authenticated user from localStorage.
 * @returns {Promise<{success: boolean, user?: object}>}
 */
export async function getCurrentUser() {
  await delay(100);
  const auth = readStoredAuth();
  if (auth?.isAuthenticated && auth?.user) {
    return { success: true, user: auth.user };
  }
  return { success: false, user: null };
}

/**
 * Update the current user's profile information.
 * @param {object} updates - Fields to update (name, email, etc.)
 * @returns {Promise<{success: boolean, message: string, user?: object}>}
 */
export async function updateProfile(updates) {
  await delay();
  const auth = readStoredAuth();
  if (!auth?.isAuthenticated || !auth?.user) {
    return { success: false, message: 'No authenticated user found.' };
  }

  const users = readStoredUsers();
  const index = users.findIndex((u) => u.email === auth.user.email);
  if (index === -1) {
    return { success: false, message: 'User not found in system.' };
  }

  const updatedUser = { ...users[index], ...updates };
  users[index] = updatedUser;
  writeStoredUsers(users);

  const { password: _, ...userWithoutPassword } = updatedUser;
  writeStoredAuth({ ...auth, user: userWithoutPassword });

  return { success: true, message: 'Profile updated successfully.', user: userWithoutPassword };
}
