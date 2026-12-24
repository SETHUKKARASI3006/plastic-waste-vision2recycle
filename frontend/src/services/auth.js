// User Authentication & Account-Scoped Storage Service

const USERS_STORAGE_KEY = 'vision2recycle_registered_users';
const ACTIVE_USER_KEY = 'vision2recycle_active_user';
const SCAN_HISTORY_PREFIX = 'vision2recycle_scans_';

// Pre-seeded demo accounts for instant evaluation
const DEMO_ACCOUNTS = [
  {
    id: 'user-demo-1',
    name: 'Aarav Sharma',
    email: 'aarav.eco@sih2026.in',
    password: 'password123',
    role: 'Eco Citizen',
    avatar: '👨‍🌾',
    createdAt: '2026-10-01T00:00:00Z'
  },
  {
    id: 'user-demo-2',
    name: 'Priya Patel',
    email: 'priya.mrf@sih2026.in',
    password: 'password123',
    role: 'MRF Facility Operator',
    avatar: '👩‍🔬',
    createdAt: '2026-10-02T00:00:00Z'
  }
];

// Initialize users storage if empty
function initializeUsers() {
  const existing = localStorage.getItem(USERS_STORAGE_KEY);
  if (!existing) {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(DEMO_ACCOUNTS));
  }
}

/**
 * Get current authenticated user
 */
export function getCurrentUser() {
  initializeUsers();
  const raw = localStorage.getItem(ACTIVE_USER_KEY);
  if (raw) {
    try {
      return JSON.parse(raw);
    } catch (e) {
      return null;
    }
  }
  // Default to first demo account if no active session
  const defaultUser = DEMO_ACCOUNTS[0];
  localStorage.setItem(ACTIVE_USER_KEY, JSON.stringify(defaultUser));
  return defaultUser;
}

/**
 * Login user by email & password
 */
export async function loginUser(email, password) {
  initializeUsers();
  const users = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || '[]');
  const found = users.find(u => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password);

  if (!found) {
    throw new Error('Invalid email or password. Please check your credentials.');
  }

  localStorage.setItem(ACTIVE_USER_KEY, JSON.stringify(found));
  return found;
}

/**
 * Register a new user account
 */
export async function registerUser({ name, email, password, role = 'Eco Citizen' }) {
  initializeUsers();
  const users = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || '[]');
  const exists = users.some(u => u.email.toLowerCase() === email.trim().toLowerCase());

  if (exists) {
    throw new Error('An account with this email address already exists.');
  }

  const roleAvatars = {
    'Eco Citizen': '🌱',
    'MRF Facility Operator': '⚙️',
    'Sustainability Auditor': '📋',
    'Corporate ESG Manager': '🏢'
  };

  const newUser = {
    id: 'user-' + Date.now(),
    name: name.trim(),
    email: email.trim().toLowerCase(),
    password,
    role,
    avatar: roleAvatars[role] || '👤',
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  localStorage.setItem(ACTIVE_USER_KEY, JSON.stringify(newUser));
  return newUser;
}

/**
 * Log out active user
 */
export function logoutUser() {
  localStorage.removeItem(ACTIVE_USER_KEY);
}

/**
 * Get scan history scoped to a specific user
 */
export function getUserScans(userEmail) {
  if (!userEmail) return [];
  const key = `${SCAN_HISTORY_PREFIX}${userEmail.toLowerCase()}`;
  const raw = localStorage.getItem(key);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch (e) {
    return [];
  }
}

/**
 * Save new scan record into user's private history
 */
export function saveUserScan(userEmail, scanResult) {
  if (!userEmail || !scanResult) return;
  const key = `${SCAN_HISTORY_PREFIX}${userEmail.toLowerCase()}`;
  const existing = getUserScans(userEmail);

  const enrichedScan = {
    id: scanResult.id || 'scan-' + Date.now(),
    date: scanResult.timestamp || new Date().toISOString(),
    userEmail: userEmail.toLowerCase(),
    itemTitle: scanResult.title || scanResult.category,
    plasticType: scanResult.plasticType,
    weightGrams: scanResult.weightGrams,
    recyclable: scanResult.recyclable,
    carbonSavedKg: scanResult.carbon?.saved || 0.02,
    score: scanResult.score,
    cleanliness: scanResult.cleanliness?.status || 'Clean',
    subComponentsCount: scanResult.subComponents?.length || 1,
    disposalChoice: scanResult.recyclable ? 'Recycled' : 'Landfilled'
  };

  const updated = [enrichedScan, ...existing];
  localStorage.setItem(key, JSON.stringify(updated));
  return updated;
}

/**
 * Clear all scan history for a specific user
 */
export function clearUserScans(userEmail) {
  if (!userEmail) return;
  const key = `${SCAN_HISTORY_PREFIX}${userEmail.toLowerCase()}`;
  localStorage.removeItem(key);
}

export { DEMO_ACCOUNTS };
