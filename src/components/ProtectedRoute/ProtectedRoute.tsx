import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { selectSignInAuthenticated } from "../../pages/sign-in/redux/selectors";

export interface ProtectedRouteProps {
  children: React.JSX.Element;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const isAuthentificated = useSelector(selectSignInAuthenticated);

  if (!isAuthentificated) {
    return <Navigate to="/sign-in" replace />;
  }

  return children;
};

export default ProtectedRoute;
