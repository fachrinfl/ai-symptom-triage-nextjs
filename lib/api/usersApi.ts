import { API_CONFIG } from '@/config/api';

export interface User {
  id: string;
  full_name: string;
  email: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface UserCreate {
  full_name: string;
  email: string;
  password: string;
}

export interface UserUpdate {
  full_name?: string;
  email?: string;
  password?: string;
  is_active?: boolean;
}

export interface UsersListResponse {
  users: User[];
  total: number;
  page: number;
  limit: number;
}

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const errorText = await response.text();
    let errorMessage = `API Error: ${response.status}`;
    try {
      const errorJson = JSON.parse(errorText);
      errorMessage = errorJson.detail || errorMessage;
    } catch {
      errorMessage = errorText || errorMessage;
    }
    throw new Error(errorMessage);
  }
  return response.json();
}

async function getAuthHeaders(): Promise<HeadersInit> {
  const token = localStorage.getItem('auth_token');
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  };
}

export async function getUsers(params: {
  page?: number;
  limit?: number;
  search?: string;
}): Promise<UsersListResponse> {
  const queryParams = new URLSearchParams();
  if (params.page) queryParams.append('page', params.page.toString());
  if (params.limit) queryParams.append('limit', params.limit.toString());
  if (params.search) queryParams.append('search', params.search);

  const response = await fetch(
    `${API_CONFIG.baseUrl}/admin/users?${queryParams}`,
    {
      headers: await getAuthHeaders(),
    }
  );
  return handleResponse<UsersListResponse>(response);
}

export async function getUser(id: string): Promise<User> {
  const response = await fetch(`${API_CONFIG.baseUrl}/admin/users/${id}`, {
    headers: await getAuthHeaders(),
  });
  return handleResponse<User>(response);
}

export async function createUser(userData: UserCreate): Promise<User> {
  const response = await fetch(`${API_CONFIG.baseUrl}/admin/users`, {
    method: 'POST',
    headers: await getAuthHeaders(),
    body: JSON.stringify(userData),
  });
  return handleResponse<User>(response);
}

export async function updateUser(id: string, userData: UserUpdate): Promise<User> {
  const response = await fetch(`${API_CONFIG.baseUrl}/admin/users/${id}`, {
    method: 'PUT',
    headers: await getAuthHeaders(),
    body: JSON.stringify(userData),
  });
  return handleResponse<User>(response);
}

export async function deleteUser(id: string): Promise<void> {
  const response = await fetch(`${API_CONFIG.baseUrl}/admin/users/${id}`, {
    method: 'DELETE',
    headers: await getAuthHeaders(),
  });
  if (!response.ok) {
    const errorText = await response.text();
    let errorMessage = `API Error: ${response.status}`;
    try {
      const errorJson = JSON.parse(errorText);
      errorMessage = errorJson.detail || errorMessage;
    } catch {
      errorMessage = errorText || errorMessage;
    }
    throw new Error(errorMessage);
  }
}

