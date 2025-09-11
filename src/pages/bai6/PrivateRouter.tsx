import { Navigate } from "react-router-dom";

export default function PrivateRouter({ children }: { children: React.ReactNode }) {
  const isAuthenticated = localStorage.getItem("isAuthenticated") === "true";
  return isAuthenticated ? <>{children}</> : <Navigate to="/bai5/login" replace />;
}
