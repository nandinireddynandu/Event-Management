import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth'; // updated path
import type { JSX } from 'react';

type Props = {
  children: JSX.Element;
};

const AdminRoute = ({ children }: Props) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (!user.isAdmin) {
    return <Navigate to="/" />;
  }

  return children;
};

export default AdminRoute;
