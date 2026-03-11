import { Navigate } from "react-router-dom";
import { useDetails } from "../Context/userContext";

const ProtectedRoute = ({ children }) => {
  const { user } = useDetails();

  if (!user) {
    // Redirect to login if not authenticated
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
