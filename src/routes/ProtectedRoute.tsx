// import { Navigate } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';
// import type { JSX } from 'react';

// const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
//   const { user } = useAuth();
//   return user ? children : <Navigate to="/login" />;
// };

// export default ProtectedRoute;

// import { Navigate } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';
// import type { JSX } from 'react';

// const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
//   const { user } = useAuth();

//   // if (loading) {
//   //   return <div>Loading...</div>; // or your spinner component
//   // }

//   return user ? children : <Navigate to="/login" />;
// };

// export default ProtectedRoute;

import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import type { JSX } from "react";

type Props = {
  children: JSX.Element;
  allowedRoles?: string[];
  redirectPath?: string;
};

export default function ProtectedRoute({
  children,
  allowedRoles,
  redirectPath = "/login"
}: Props) {
  const { user, loading } = useAuth();

  if (loading) {
  return (
    <div className="flex justify-center items-center h-full">
      <p>Loading...</p>
    </div>
  );
}


  if (!user) {
    return <Navigate to={redirectPath} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role ?? "")) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

