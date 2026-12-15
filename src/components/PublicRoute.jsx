import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Keeps authenticated users away from guest-only pages (login/register).
const PublicRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (isAuthenticated) {
    return <Navigate to={location.state?.from?.pathname || "/"} replace />;
  }

  return children;
};

export default PublicRoute;
