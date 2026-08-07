export interface User {
  id: string;
  userName: string;
  name: string;
  lastName: string;
  role: string;
  isActive: boolean;
  createdAt: string;
  modifiedAt: string;
}

export interface CreateUserPayload {
  userName: string;
  role: string;
}

export interface UpdateUserPayload {
  name: string;
  lastName: string;
  role: string;
  isActive: boolean;
}
