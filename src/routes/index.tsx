import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom"
import { Suspense, lazy } from "react"

// Layouts
import MainLayout from "@/layouts/main-layout"
import AdminLayout from "@/layouts/admin-layout"
import AuthLayout from "@/layouts/auth-layout"
import { ProtectedRoute } from "./protectedRoute"
import NotFoundPage from "@/components/PageNotFound"

// Pages - Lazy loaded
const LoginPage = lazy(() => import("@/features/auth/pages/login"))
const RegisterPage = lazy(() => import("@/features/auth/pages/register"))
const ForgotPasswordPage = lazy(() => import("@/features/auth/pages/forgot-password"))

const AdminDashboardPage = lazy(() => import("@/features/admin/pages/dashboard"))
const DropshipperDashboardPage = lazy(() => import("@/features/dropshipper/pages/dashboard"))
const WholesalerDashboardPage = lazy(() => import("@/features/wholesaler/pages/dashboard"))

// Loading fallback
const LoadingFallback = () => (
  <div className="flex h-screen w-full items-center justify-center">
    <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-t-2 border-blue-500"></div>
  </div>
)

// Router configuration
const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="/login" replace />,
      },
      {
        path: "unauthorized",
        element: <div>You are not authorized to access this page</div>,
      },
    ],
  },
  {
    path: "/",
    element: <AuthLayout />,
    children: [
      {
        path: "login",
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <LoginPage />
          </Suspense>
        ),
      },
      {
        path: "register",
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <RegisterPage />
          </Suspense>
        ),
      },
      {
        path: "forgot-password",
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <ForgotPasswordPage />
          </Suspense>
        ),
      },
    ],
  },
  {
    path: "/admin",
    element: (
      // <ProtectedRoute allowedRoles={["admin"]}>
        <AdminLayout />
      // </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="/admin/dashboard" replace />,
      },
      {
        path: "dashboard",
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <AdminDashboardPage />
          </Suspense>
        ),
      },
      // Add other admin routes here
    ],
  },
  {
    path: "/dropshipper",
    element: (
      // <ProtectedRoute allowedRoles={["dropshipper"]}>
        <MainLayout />
      // </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="/dropshipper/dashboard" replace />,
      },
      {
        path: "dashboard",
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <DropshipperDashboardPage />
          </Suspense>
        ),
      },
      // Add other dropshipper routes here
    ],
  },
  {
    path: "/wholesaler",
    element: (
      // <ProtectedRoute allowedRoles={["wholesaler"]}>
        <MainLayout />
      // </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="/wholesaler/dashboard" replace />,
      },
      {
        path: "dashboard",
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <WholesalerDashboardPage />
          </Suspense>
        ),
      },
      // Add other wholesaler routes here
    ],
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
])

export default function AppRoutes() {
  return <RouterProvider router={router} />
}
