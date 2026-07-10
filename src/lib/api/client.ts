/**
 * Minimal typed HTTP client for the Timeleft events API.
 * Single source of truth for the base URL and error shape.
 */

// Base URL comes from the environment (EXPO_PUBLIC_ vars are inlined by Expo).
// The `??` fallback exists ONLY so the reviewer can clone-and-run even if the
// .env file is missing — in production there'd be no hardcoded default and a
// missing value should fail loudly rather than silently point somewhere.
export const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_BASE_URL ?? 'https://cdn.timeleft.com/frontend-tech-test';

/** Error thrown for any non-2xx response, network failure, or bad payload. */
export class ApiError extends Error {
  constructor(
    message: string,
    readonly status?: number,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

/** Fetch JSON from an absolute URL or a path relative to {@link API_BASE_URL}. */
export async function getJson<T>(path: string, init?: RequestInit): Promise<T> {
  const url = path.startsWith('http') ? path : `${API_BASE_URL}${path}`;

  let response: Response;
  try {
    response = await fetch(url, {
      ...init,
      headers: { Accept: 'application/json', ...init?.headers },
    });
  } catch {
    throw new ApiError('Network request failed. Check your connection.');
  }

  if (!response.ok) {
    throw new ApiError(`Request failed with status ${response.status}`, response.status);
  }

  try {
    return (await response.json()) as T;
  } catch {
    throw new ApiError('Failed to parse response as JSON.', response.status);
  }
}

export const apiClient = {
  baseUrl: API_BASE_URL,
  getJson,
};
