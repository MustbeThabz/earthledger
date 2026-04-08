export interface SessionUser {
  id: string
  email: string
  display_name: string
  weekly_goal: number
}

export interface UserProfile extends SessionUser {}

export interface Activity {
  id: string
  user_id: string
  activity_name: string
  category: string
  quantity: number
  unit: string
  co2_factor: number
  total_emissions: number
  logged_at: string
}

export interface CommunityLeaderboardEntry {
  user_id: string
  display_name: string
  total_emissions: number
  activities_count: number
}

export interface CommunityResponse {
  leaderboard: CommunityLeaderboardEntry[]
  stats: {
    totalUsers: number
    totalEmissionsReduced: number
    totalActivitiesLogged: number
  }
}

async function apiFetch<T>(input: RequestInfo, init?: RequestInit): Promise<T> {
  const response = await fetch(input, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    ...init,
  })

  const text = await response.text()
  const data = text ? JSON.parse(text) : null

  if (!response.ok) {
    throw new Error(data?.error ?? 'Request failed')
  }

  return data as T
}

export async function getSession() {
  return apiFetch<{ session: { user: SessionUser } | null }>('/api/auth/session')
}

export async function signUp(payload: {
  email: string
  password: string
  displayName: string
}) {
  return apiFetch<{ user: SessionUser }>('/api/auth/signup', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function signIn(payload: { email: string; password: string }) {
  return apiFetch<{ user: SessionUser }>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function signOut() {
  return apiFetch<{ success: true }>('/api/auth/logout', {
    method: 'POST',
    body: JSON.stringify({}),
  })
}

export async function getProfile() {
  return apiFetch<UserProfile>('/api/profile')
}

export async function updateProfile(payload: {
  display_name: string
  weekly_goal: number
}) {
  return apiFetch<UserProfile>('/api/profile', {
    method: 'PATCH',
    body: JSON.stringify(payload),
  })
}

export async function getActivities(category?: string) {
  const query = category ? `?category=${encodeURIComponent(category)}` : ''
  return apiFetch<Activity[]>(`/api/activities${query}`)
}

export async function createActivity(payload: {
  activity_name: string
  category: string
  quantity: number
  unit: string
  co2_factor: number
  total_emissions: number
}) {
  return apiFetch<{ success: true }>('/api/activities', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function getCommunity() {
  return apiFetch<CommunityResponse>('/api/community')
}
