import { Routes, Route, Navigate } from "react-router-dom";
import PrivateRoute from "./PrivateRoute";
import DashboardLayout from "../layouts/DashboardLayout";
import Login from "../pages/Login";
import Dashboard from "../pages/DashBoard";
import Users from "../pages/Users";
 
export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
 
      <Route
        path="/"
        element={
          <PrivateRoute>
            <DashboardLayout />
          </PrivateRoute>
        }
      >
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="users" element={<Users />} />
        
      </Route>
 
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
 