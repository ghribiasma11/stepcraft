const rawApiBaseUrl = import.meta.env.VITE_API_BASE_URL

if (!rawApiBaseUrl) {
  throw new Error('VITE_API_BASE_URL is required')
}

export const API_BASE_URL = rawApiBaseUrl.replace(/\/$/, '')
export const API_ENDPOINT = `${API_BASE_URL}/api/v1`
