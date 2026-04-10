export interface CreateUserRequest {
  fullName: string;
  email: string;
  phone: string;
  role: "admin" | "instructor" | "learner";
  password: string;
  confirmPassword: string;
}
 
export interface UserDto {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role: string;
  createdAt: string;
}
 
