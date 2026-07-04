import { Navigate, useLocation } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";
import LoadingState from "./LoadingState";

function ProtectedRoute({ children }) {
  const { isAuthenticated, isRestoring } = useAuth();
  const location = useLocation();

  if (isRestoring) {
    return <LoadingState message="Restoring your session..." />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return children;
}

export default ProtectedRoute;
