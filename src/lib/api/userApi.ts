import { User } from "@/types/App"

// Define the base API URL
const API_URL = "/api"

// Define the response types
interface LoginResponse {
  user: User
  token: string
}

interface LoginRequest {
  email: string
  password: string
}

// Login user
export const loginUser = async (credentials: LoginRequest): Promise<LoginResponse> => {
  // In a real app, this would be an actual API call
  // For now, we'll simulate a successful login for testing

  // Uncomment this for actual API implementation
  // const response = await axios.post<LoginResponse>(`${API_URL}/auth/login`, credentials);
  // return response.data;

  // Mock implementation for development
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simulate successful login with admin role
      if (credentials.email === "admin@example.com" && credentials.password === "password") {
        resolve({
          user: {
            id: "1",
            email: credentials.email,
            name: "Admin User",
            role: "admin",
          },
          token: "mock-jwt-token",
        })
      }
      // Simulate successful login with dropshipper role
      else if (credentials.email === "dropshipper@example.com" && credentials.password === "password") {
        resolve({
          user: {
            id: "2",
            email: credentials.email,
            name: "Dropshipper User",
            role: "dropshipper",
          },
          token: "mock-jwt-token",
        })
      }
      // Simulate successful login with wholesaler role
      else if (credentials.email === "wholesaler@example.com" && credentials.password === "password") {
        resolve({
          user: {
            id: "3",
            email: credentials.email,
            name: "Wholesaler User",
            role: "wholesaler",
          },
          token: "mock-jwt-token",
        })
      }
      // Simulate failed login
      else {
        reject(new Error("Invalid email or password"))
      }
    }, 500) // Simulate network delay
  })
}

// Get current user
export const getCurrentUser = async (): Promise<User> => {
  // In a real app, this would fetch the user profile using the stored token
  // const response = await axios.get<User>(`${API_URL}/auth/me`);
  // return response.data;

  // Mock implementation
  return {
    id: "1",
    email: "admin@example.com",
    name: "Admin User",
    role: "admin",
  }
}

// Logout user
export const logoutUser = async (): Promise<void> => {
  // In a real app, this would call the logout endpoint
  // await axios.post(`${API_URL}/auth/logout`);

  // For now, we'll just simulate a successful logout
  return Promise.resolve()
}
