import { type ReactNode } from "react";
import { useAuth } from "../../context/AuthContext";
import { Navigate } from "react-router";

const PublicRoutes = ({ children }: { children: ReactNode }) => {
  const { user, loading } = useAuth();

  if (loading) return <div> Loading ... </div>;

  if (user) return <Navigate to="/chat" replace />;

  return children;
};

export default PublicRoutes;
