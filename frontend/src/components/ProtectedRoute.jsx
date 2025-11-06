import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { user } = useAuth();

  if (!user) {
    // If user is not logged in → redirect to login page
    return <Navigate to="/login" replace />;
  }

  return children; // If user logged in → render the page
}
