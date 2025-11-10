import { User, UsersResponse } from '../types/user';

const API_BASE_URL = 'http://localhost:3000';

export const fetchUsers = async (searchTerm?: string): Promise<User[]> => {
  const url = searchTerm 
    ? `${API_BASE_URL}?term=${encodeURIComponent(searchTerm)}`
    : API_BASE_URL;

  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error('Failed to fetch users');
  }

  const data: UsersResponse = await response.json();
  
  if (!data.success) {
    throw new Error(data.error?.message || 'Failed to fetch users');
  }

  return data.data;
};

