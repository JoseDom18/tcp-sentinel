export interface UserResponse {
  id: string;
  userName: string;
  name: string;
  lastName: string;
  role: string;
  isActive: boolean;
  createdAt: string;
  modifiedAt: string;
}

export interface UpdateUserRequest {
  name: string;
  lastName: string;
  role: string;
  isActive: boolean;
}
