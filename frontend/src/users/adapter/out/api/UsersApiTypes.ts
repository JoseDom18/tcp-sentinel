export interface UserResponse {
  id: string;
  userName: string;
  name: string;
  lastName: string;
  role: string;
  isActive: boolean;
}

export interface UpdateUserRequest {
  name: string;
  lastName: string;
  role: string;
  isActive: boolean;
}
