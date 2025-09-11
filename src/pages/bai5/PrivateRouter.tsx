import React, { useState } from "react";
import { Navigate } from "react-router-dom";

interface Props {
  children: React.ReactNode;
}

export default function PrivateRouter({ children }: Props) {
  const [isAuthenticated] = useState<boolean>(false); 
  // đổi sang true để cho phép vào /account

  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
}
