import { Navigate, Outlet } from "react-router";
import { useAuth } from "../model/useAuth";

export function ProtectedRoute() {
  const { accessToken } = useAuth();

  if (!accessToken) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
