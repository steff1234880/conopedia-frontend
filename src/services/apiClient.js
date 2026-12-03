/**
 * Centralized API Client for Canopedia Backend
 *
 * Uses VITE_API_BASE_URL from environment configuration.
 * Attaches Bearer token authentication when available.
 */
import { demoAuthService } from './authService';

export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'https://canopedia.myedtekpartner.com/api'
).replace(/\/+$/, '');

export function getAuthToken() {
  const user = demoAuthService.getCurrentUser();
  return user?.token || '';
}

export async function apiRequest(path, options = {}) {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const url = `${API_BASE_URL}${normalizedPath}`;
  const token = getAuthToken();

  const headers = {
    Accept: 'application/json',
    ...(options.body ? { 'Content-Type': 'application/json' } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const response = await fetch(url, {
    ...options,
    headers,
  });

  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    const text = await response.text();
    throw new Error(
      `Unexpected non-JSON response (${response.status}) from ${normalizedPath}: ${text.slice(0, 120)}`
    );
  }

  const data = await response.json();

  if (!response.ok || data?.success === false) {
    const message =
      data?.message ||
      (data?.errors ? Object.values(data.errors).flat().join(' ') : '') ||
      `Request failed with status ${response.status}`;
    const error = new Error(message);
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
}

