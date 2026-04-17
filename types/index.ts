export interface User {
  id: number;
  name: string;
  email: string;
  createdAt: string;
}

export interface UserFormData {
  name: string;
  email: string;
}

export interface ApiResponse<T> {
  data?: T;
  error?: string;
}
