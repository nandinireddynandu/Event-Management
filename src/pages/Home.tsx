import { useAuth } from "../context/AuthContext";

const Home = () => {
  const { user } = useAuth();

  return (
    <div style={{ padding: '1rem' }}>
      <h1>Welcome to the Event Management Platform, {user?.email}</h1>
      <p>This is your dashboard. Your events will appear here soon.</p>
    </div>
  );
};

export default Home;
