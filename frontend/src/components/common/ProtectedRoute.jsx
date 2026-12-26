import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Loader from "./Loader";

const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { user, isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <Loader fullScreen text="Verifying Access..." />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(user?.role)) {
    const roleRedirectMap = {
      student: "/student/dashboard",
      staff: "/staff/dashboard",
      warden: "/warden/dashboard",
      matron: "/warden/dashboard",
      super_admin: "/admin/dashboard",
    };
    return <Navigate to={roleRedirectMap[user?.role] || "/"} replace />;
  }

  return children;
};

export default ProtectedRoute;
