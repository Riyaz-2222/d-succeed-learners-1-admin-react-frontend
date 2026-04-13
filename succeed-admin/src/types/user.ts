export type UserRole = "grand_admin" | "admin" | "learner";
 
export interface CreateUserRequest {
  fullName: string;
  email: string;
  phone: string;
  role: UserRole;
  password: string;
  confirmPassword: string;
}
 
export interface UpdateUserRequest {
  fullName: string;
  email: string;
  phone: string;
  role: UserRole;
}
 
export interface UserDto {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role: UserRole;
  createdAt: string;
}