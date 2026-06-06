import { apiRequest } from './api';

const AUTH_KEY = 'salazar_auth_user';
const DEFAULT_ROLE = 'viewer';

const normalizeEmail = (email) => String(email || '').trim().toLowerCase();

export const getCurrentUser = () => {
  const raw = sessionStorage.getItem(AUTH_KEY) || localStorage.getItem(AUTH_KEY);
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
};

export const setAuthUser = (user, rememberMe = false) => {
  sessionStorage.removeItem(AUTH_KEY);
  localStorage.removeItem(AUTH_KEY);

  const payload = {
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    email: normalizeEmail(user.email),
    role: user.role || DEFAULT_ROLE,
    createdAt: user.createdAt || new Date().toISOString(),
    isActive: user.isActive ?? true,
  };

  if (rememberMe) {
    localStorage.setItem(AUTH_KEY, JSON.stringify(payload));
  } else {
    sessionStorage.setItem(AUTH_KEY, JSON.stringify(payload));
  }
};

export const clearAuthUser = () => {
  sessionStorage.removeItem(AUTH_KEY);
  localStorage.removeItem(AUTH_KEY);
};

export const loadUsers = () => apiRequest('/users');

export const createUser = (user) =>
  apiRequest('/users', {
    method: 'POST',
    body: JSON.stringify(user),
  });

export const updateUser = (id, user) =>
  apiRequest(`/users/${id}`, {
    method: 'PUT',
    body: JSON.stringify(user),
  });

export const updateUserStatus = (id, isActive) =>
  apiRequest(`/users/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ isActive }),
  });

export const deleteUser = (id) =>
  apiRequest(`/users/${id}`, {
    method: 'DELETE',
  });

export const signIn = async ({ email, password, rememberMe }) => {
  try {
    const { user } = await apiRequest('/users/login', {
      method: 'POST',
      body: JSON.stringify({ email: normalizeEmail(email), password }),
    });

    setAuthUser(user, rememberMe);
    return { success: true, user };
  } catch (error) {
    return { success: false, message: error.message, errors: error.errors };
  }
};

export const signUp = async ({ firstName, lastName, email, password }) => {
  try {
    const { user } = await apiRequest('/users/register', {
      method: 'POST',
      body: JSON.stringify({
        firstName,
        lastName,
        email: normalizeEmail(email),
        password,
      }),
    });

    setAuthUser(user, false);
    return { success: true, user };
  } catch (error) {
    return { success: false, message: error.message, errors: error.errors };
  }
};

export const userFormPayload = (form) => ({
  firstName: String(form.firstName).trim(),
  lastName: String(form.lastName).trim(),
  age: String(form.age).trim(),
  gender: String(form.gender).trim().toLowerCase(),
  contactNumber: String(form.contactNumber).trim(),
  email: normalizeEmail(form.email),
  role: String(form.role || DEFAULT_ROLE).trim().toLowerCase(),
  username: String(form.username).trim().toLowerCase(),
  password: String(form.password),
  address: String(form.address).trim(),
  isActive: Boolean(form.isActive),
});
