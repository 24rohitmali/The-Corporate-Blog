// User types
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'ADMIN' | 'AUTHOR' | 'USER';
  createdAt: string;
  updatedAt: string;
}
