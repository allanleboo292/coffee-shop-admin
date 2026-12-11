import { Navigate, useLocation } from "react-router";
import { useAuth } from "../AuthContext";

export default function RequireAuth({ children }) {
  const { isAdmin } = useAuth();
  const location = useLocation();
  return isAdmin ? children : <Navigate to="/login" replace state={{ from: location.pathname }} />;
}