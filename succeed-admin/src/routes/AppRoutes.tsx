import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import PrivateRoute from "./PrivateRoute";
import DashboardLayout from "../layouts/DashboardLayout";
import Login from "../pages/Login";

// Lazy loaded pages
// These pages are NOT loaded until the user actually visits them.
// This makes the initial app load faster.
const Dashboard  = lazy(() => import("../pages/DashBoard"));
const Users      = lazy(() => import("../pages/Users"));
const UserForm = lazy(()=> import("../pages/UserForm"));

//  Fallback shown while a lazy page is loading 
function PageLoader() {
  return (
    <div className="flex items-center justify-center h-full py-20">
      <div className="w-5 h-5 border-2 border-white/20 border-t-[#5aabff] rounded-full animate-spin" />
    </div>
  );
}

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/login" element={<Login />} />

      {/* Protected — all pages inside DashboardLayout */}
      <Route
        path="/"
        element={
          <PrivateRoute>
            <DashboardLayout />
          </PrivateRoute>
        }
      >
        <Route index element={<Navigate to="/dashboard" replace />} />

        {/* Each page is wrapped in Suspense so PageLoader shows while it loads */}
        <Route path="dashboard" element={<Suspense fallback={<PageLoader />}><Dashboard /></Suspense>} />

        {/* Users sub-routes */}
        <Route path="users"          element={<Suspense fallback={<PageLoader />}><Users /></Suspense>} />
        <Route path="users/add"      element={<Suspense fallback={<PageLoader />}><UserForm /></Suspense>} />
        <Route path="users/:id/edit" element={<Suspense fallback={<PageLoader />}><UserForm /></Suspense>} />
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}