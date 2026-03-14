import { useState, useEffect } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { verifyUserRole } from "./apiService";

const ProtectedRoute = ({ allowedRoles }) => {
  const [role, setRole] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const storedEmail = sessionStorage.getItem("userEmail");

      if (!storedEmail) {
        setRole(null);
        setIsLoading(false);
        return;
      }

      // Call our specific verification function
      const userRole = await verifyUserRole(storedEmail);
      setRole(userRole);
      setIsLoading(false);
    };

    checkAuth();
  }, []);

  if (isLoading) {
    return <div>Verifying Access...</div>;
  }

  // If no role found, they aren't logged in
  if (!role) {
    return <Navigate to="/" replace />;
  }

  // Check if "hr" or "emp" is in the allowedRoles array
  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
