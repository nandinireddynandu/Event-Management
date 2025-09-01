// import { Routes, Route } from 'react-router-dom';
// import HomePage from './pages/Home';
// import LoginPage from './pages/LoginPage';
// import SignupPage from './pages/SignupPage';
// import DashboardPage from './pages/Dashboard';
// import Navbar from './components/Navbar';
// import ProtectedRoute from './routes/ProtectedRoute';
// import MyEventsPage from './pages/MyEventsPage';
// import AdminRoute from './routes/AdminRoute';
// import AdminDashboard from './pages/AdminDashboard';
// import EventsPage from './pages/EventsPage';

// function App() {
//   return (
//     <>
//       <Navbar />
//       <Routes>
//       {/* <Route path="/" element={<HomePage />} /> */}
//       <Route
//   path="/"
//   element={
//     <ProtectedRoute>
//       <HomePage />
//     </ProtectedRoute>
//   }
// />
// <Route
//   path="/admin"
//   element={
//     <AdminRoute>
//       <AdminDashboard />
//     </AdminRoute>
//   }
// />
// <Route
//   path="/my-events"
//   element={
//     <ProtectedRoute>
//       <MyEventsPage />
//     </ProtectedRoute>
//   }
// />
//       <Route path="/login" element={<LoginPage />} />
//       <Route path="/events" element={<EventsPage />} />
//       <Route path="/signup" element={<SignupPage />} />
//       <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
//     </Routes>
//     </>
//   );
// }

// export default App;

// import { Routes, Route, Navigate } from 'react-router-dom';
// import { useAuth } from './context/AuthContext';
// import HomePage from './pages/Home';
// import LoginPage from './pages/LoginPage';
// import SignupPage from './pages/SignupPage';
// import DashboardPage from './pages/Dashboard';
// import Navbar from './components/Navbar';
// import ProtectedRoute from './routes/ProtectedRoute';
// import MyEventsPage from './pages/MyEventsPage';
// import AdminRoute from './routes/AdminRoute';
// import AdminDashboard from './pages/AdminDashboard';
// import EventsPage from './pages/EventsPage';

// function App() {
//   const { user } = useAuth();

//   return (
//     <>
//       <Navbar />
//       <Routes>
//         {/* Home - protected */}
//         <Route
//           path="/"
//           element={
//             <ProtectedRoute>
//               <HomePage />
//             </ProtectedRoute>
//           }
//         />

//         {/* Admin - protected & role-checked */}
//         <Route
//           path="/admin"
//           element={
//             <AdminRoute>
//               <AdminDashboard />
//             </AdminRoute>
//           }
//         />

//         {/* My Events - protected */}
//         <Route
//           path="/my-events"
//           element={
//             <ProtectedRoute>
//               <MyEventsPage />
//             </ProtectedRoute>
//           }
//         />

//         {/* Auth pages - redirect if logged in */}
//         <Route
//           path="/login"
//           element={user ? <Navigate to="/events" /> : <LoginPage />}
//         />
//         <Route
//           path="/signup"
//           element={user ? <Navigate to="/events" /> : <SignupPage />}
//         />

//         {/* Public events page */}
//         <Route path="/events" element={<EventsPage />} />

//         {/* Dashboard - protected */}
//         <Route
//           path="/dashboard"
//           element={
//             <ProtectedRoute>
//               <DashboardPage />
//             </ProtectedRoute>
//           }
//         />
//       </Routes>
//     </>
//   );
// }

// export default App;

// import { Routes, Route } from "react-router-dom";
// import LoginPage from './pages/LoginPage';
// import SignupPage from './pages/SignupPage';
// import Dashboard from "./pages/Dashboard";
// import NotFound from "./pages/NotFound";
// import AuthGuard from "./components/AuthGuard";
// import AdminDashboard from "./pages/AdminDashboard";

// function AppRoutes() {
//   return (
//       <Routes>
//         {/* Public */}
//         <Route path="/login" element={<LoginPage />} />
//         <Route path="/signup" element={<SignupPage />} />

//         {/* Protected - Dashboard */}
//         <Route
//           path="/dashboard"
//           element={
//             <AuthGuard allowedRoles={["user", "admin"]}>
//               <Dashboard />
//             </AuthGuard>
//           }
//         />

//         {/* Protected - Admin */}
//         <Route 
//   path="/admin"
//   element={
//     <AuthGuard allowedRoles={["admin"]} redirectPath="/login">
//       <AdminDashboard />
//     </AuthGuard>
//   }
// />


//         {/* Catch-all for 404 */}
//         <Route path="*" element={<NotFound />} />
//       </Routes>
//   );
// }

// export default AppRoutes;

import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/Home";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import DashboardPage from "./pages/Dashboard";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./routes/ProtectedRoute";
import MyEventsPage from "./pages/MyEventsPage";
import AdminDashboard from "./pages/AdminDashboard";
import EventsPage from "./pages/EventsPage";
import NotFoundPage from "./pages/NotFound";
import Profile from "./pages/profile";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <HomePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-events"
          element={
            <ProtectedRoute>
              <MyEventsPage />
            </ProtectedRoute>
          }
        />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/events" element={<ProtectedRoute><EventsPage /></ProtectedRoute>}/>
        <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>}/>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}
