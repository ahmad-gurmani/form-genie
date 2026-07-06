import { useUserStore } from "@/store/userStore"
import { Navigate } from "react-router-dom"

// Protected route component
export const ProtectedRoute = ({
    children,
    allowedRoles = [],
  }: {
    children: React.ReactNode
    allowedRoles?: string[]
  }) => {
    const { isAuthenticated, user } = useUserStore()
  
    if (!isAuthenticated) {
      return <Navigate to="/login" replace />
    }
  
    if (allowedRoles.length > 0 && user && !allowedRoles.includes(user.role)) {
      // Redirect to appropriate dashboard based on role
      if (user.role === "admin") {
        return <Navigate to="/admin/dashboard" replace />
      } else if (user.role === "dropshipper") {
        return <Navigate to="/dropshipper/dashboard" replace />
      } else if (user.role === "wholesaler") {
        return <Navigate to="/wholesaler/dashboard" replace />
      }
      return <Navigate to="/unauthorized" replace />
    }
  
    return <>{children}</>
  }