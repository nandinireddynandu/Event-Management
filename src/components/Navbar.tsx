// import { Link } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';

// const Navbar = () => {
//   const { user, logout } = useAuth();

//   return (
//     <nav style={{ padding: '1rem', background: '#eee', marginBottom: '1rem' }}>
//       <Link to="/">Home</Link> |{" "}
//       {!user ? (
//         <>
//           <Link to="/login">Login</Link> |{" "}
//           <Link to="/signup">Signup</Link>
//         </>
//       ) : (
//         <>
//           <Link to="/dashboard">Dashboard</Link> |{" "}
//           <button onClick={logout}>Logout</button>
//         </>
//       )}
//     </nav>
//   );
// };
// export default Navbar;

// import { Link, useNavigate } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';

// const Navbar = () => {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     logout();
//     navigate('/login');
//   };

//   return (
//     <nav style={{ padding: '1rem', background: '#eee', marginBottom: '1rem' }}>
//       {user ? (
//         <>
//           {user.role === "admin" && (
//             <>
//               <Link to="/admin">Admin Panel</Link> |{" "}
//             </>
//           )}
//           <Link to="/">Home</Link> |{" "}
//           <Link to="/my-events">My Events</Link> |{" "}
//           <Link to="/dashboard">Dashboard</Link> |{" "}
//           <Link to="/events">Events</Link>|{" "}
//           <button onClick={handleLogout}>Logout</button>
//         </>
//       ) : (
//         <>
//           <Link to="/login">Login</Link> |{" "}
//           <Link to="/signup">Signup</Link>
//         </>
//       )}
//     </nav>
//   );
// };

// export default Navbar;

// import { Link, useNavigate, useLocation } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";

// const Navbar = () => {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();
//   const location = useLocation();

//   // hide navbar on login/signup pages
//   if (location.pathname === "/login" || location.pathname === "/signup") {
//     return null;
//   }

//   const handleLogout = () => {
//     logout();
//     navigate("/login");
//   };

//   return (
//     <nav style={{ padding: "1rem", background: "#eee", marginBottom: "1rem" }}>
//       {user ? (
//         <>
//           {user.role === "admin" && (
//             <>
//               <Link to="/admin">Admin Panel</Link> |{" "}
//             </>
//           )}
//           <Link to="/">Home</Link> |{" "}
//           <Link to="/my-events">My Events</Link> |{" "}
//           <Link to="/dashboard">Dashboard</Link> |{" "}
//           <Link to="/events">Events</Link> |{" "}
//           <button onClick={handleLogout}>Logout</button>
//         </>
//       ) : (
//         <>
//           <Link to="/login">Login</Link> | <Link to="/signup">Signup</Link>
//         </>
//       )}
//     </nav>
//   );
// };

// export default Navbar;

// import { Link, useNavigate, useLocation } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";

// const Navbar = () => {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();
//   const location = useLocation();

//   // hide navbar on login/signup pages
//   if (location.pathname === "/login" || location.pathname === "/signup") {
//     return null;
//   }

//   const handleLogout = () => {
//     logout();
//     navigate("/login");
//   };

//   return (
//     <nav className="bg-gray-100 shadow-md mb-4">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-16">
//           {/* Left side links */}
//           <div className="flex space-x-4">
//             {user ? (
//               <>
//                 {user.role === "admin" && (
//                   <Link
//                     to="/admin"
//                     className="text-gray-700 hover:text-blue-600 font-medium"
//                   >
//                     Admin Panel
//                   </Link>
//                 )}
//                 {/* <Link
//                   to="/"
//                   className="text-gray-700 hover:text-blue-600 font-medium"
//                 >
//                   Home
//                 </Link> */}
//                 <Link
//                   to="/"
//                   className="px-3 py-2 rounded-md bg-white shadow hover:bg-blue-100 text-gray-700 font-medium"
//                 >
//                   Home
//                 </Link>

//                 <Link
//                   to="/my-events"
//                   className="text-gray-700 hover:text-blue-600 font-medium"
//                 >
//                   My Events
//                 </Link>
//                 <Link
//                   to="/dashboard"
//                   className="text-gray-700 hover:text-blue-600 font-medium"
//                 >
//                   Dashboard
//                 </Link>
//                 <Link
//                   to="/events"
//                   className="text-gray-700 hover:text-blue-600 font-medium"
//                 >
//                   Events
//                 </Link>
//               </>
//             ) : (
//               <>
//                 <Link
//                   to="/login"
//                   className="text-gray-700 hover:text-blue-600 font-medium"
//                 >
//                   Login
//                 </Link>
//                 <Link
//                   to="/signup"
//                   className="text-gray-700 hover:text-blue-600 font-medium"
//                 >
//                   Signup
//                 </Link>
//               </>
//             )}
//           </div>

//           {/* Right side (logout button) */}
//           {user && (
//             <button
//               onClick={handleLogout}
//               className="ml-4 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
//             >
//               Logout
//             </button>
//           )}
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // hide navbar on login/signup pages
  if (location.pathname === "/login" || location.pathname === "/signup") {
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // helper for nice button-like links
  const linkClasses = (path: string) =>
    `${location.pathname === path
      ? "bg-blue-600 text-white border-blue-600"
      : "bg-white text-gray-700 border-gray-300 hover:bg-blue-100"
    }`;

  return (
    <nav className="bg-gray-100 shadow-md mb-4">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          {/* Left side links */}
          <div className="flex gap-3 sm:gap-6 lg:gap-8">
            {user ? (
              <>
                {user.role === "admin" && (
                  <Link to="/admin" className={linkClasses("/admin")}>
                    Admin Panel
                  </Link>
                )}
                <Link to="/" className={linkClasses("/")}>
                  Home
                </Link>
                <Link to="/my-events" className={linkClasses("/my-events")}>
                  My Events
                </Link>
                <Link to="/dashboard" className={linkClasses("/dashboard")}>
                  Dashboard
                </Link>
                <Link to="/events" className={linkClasses("/events")}>
                  Events
                </Link>
              </>
            ) : (
              <>
                <Link to="/login" className={linkClasses("/login")}>
                  Login
                </Link>
                <Link to="/signup" className={linkClasses("/signup")}>
                  Signup
                </Link>
              </>
            )}
          </div>

          {/* Right side (profile + logout) */}
          {user && (
            <div className="flex items-center gap-3">
              <div className="px-4 py-2 rounded-lg bg-gray-200 text-gray-800 border border-gray-300 shadow-sm">
                {/* {user.name || "Profile"} */}
                {user.role === "user" && (
                  <Link to="/profile" className={linkClasses("/profile")}>
                    Profile
                  </Link>
                )}
              </div>
              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 shadow-sm transition"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;


// import { Link, useNavigate, useLocation } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import { useState } from "react";
// import { Menu, X } from "lucide-react";

// const Navbar = () => {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const [isOpen, setIsOpen] = useState(false);

//   // hide navbar on login/signup pages
//   if (location.pathname === "/login" || location.pathname === "/signup") {
//     return null;
//   }

//   const handleLogout = () => {
//     logout();
//     navigate("/login");
//   };

//   const navLinks = [
//     { to: "/", label: "Home" },
//     { to: "/my-events", label: "My Events" },
//     { to: "/dashboard", label: "Dashboard" },
//     { to: "/events", label: "Events" },
//   ];

//   return (
//     <nav className="bg-gray-800 text-white">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between h-16 items-center">
//           {/* Logo / Title */}
//           <div className="text-xl font-bold">Event Manager</div>

//           {/* Desktop Links */}
//           <div className="hidden md:flex space-x-2">
//             {user ? (
//               <>
//                 {user.role === "admin" && (
//                   <Link
//                     to="/admin"
//                     className="px-3 py-2 rounded-md bg-gray-700 hover:bg-gray-600"
//                   >
//                     Admin Panel
//                   </Link>
//                 )}
//                 {navLinks.map((link) => (
//                   <Link
//                     key={link.to}
//                     to={link.to}
//                     className="px-3 py-2 rounded-md bg-gray-700 hover:bg-gray-600"
//                   >
//                     {link.label}
//                   </Link>
//                 ))}
//                 <button
//                   onClick={handleLogout}
//                   className="px-3 py-2 rounded-md bg-red-600 hover:bg-red-500"
//                 >
//                   Logout
//                 </button>
//               </>
//             ) : (
//               <>
//                 <Link
//                   to="/login"
//                   className="px-3 py-2 rounded-md bg-gray-700 hover:bg-gray-600"
//                 >
//                   Login
//                 </Link>
//                 <Link
//                   to="/signup"
//                   className="px-3 py-2 rounded-md bg-gray-700 hover:bg-gray-600"
//                 >
//                   Signup
//                 </Link>
//               </>
//             )}
//           </div>

//           {/* Mobile Menu Button */}
//           <div className="md:hidden">
//             <button onClick={() => setIsOpen(!isOpen)}>
//               {isOpen ? <X size={24} /> : <Menu size={24} />}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {isOpen && (
//         <div className="md:hidden bg-gray-700 px-4 pb-3 space-y-1">
//           {user ? (
//             <>
//               {user.role === "admin" && (
//                 <Link
//                   to="/admin"
//                   className="block px-3 py-2 rounded-md hover:bg-gray-600"
//                   onClick={() => setIsOpen(false)}
//                 >
//                   Admin Panel
//                 </Link>
//               )}
//               {navLinks.map((link) => (
//                 <Link
//                   key={link.to}
//                   to={link.to}
//                   className="block px-3 py-2 rounded-md hover:bg-gray-600"
//                   onClick={() => setIsOpen(false)}
//                 >
//                   {link.label}
//                 </Link>
//               ))}
//               <button
//                 onClick={() => {
//                   handleLogout();
//                   setIsOpen(false);
//                 }}
//                 className="w-full text-left px-3 py-2 rounded-md bg-red-600 hover:bg-red-500"
//               >
//                 Logout
//               </button>
//             </>
//           ) : (
//             <>
//               <Link
//                 to="/login"
//                 className="block px-3 py-2 rounded-md hover:bg-gray-600"
//                 onClick={() => setIsOpen(false)}
//               >
//                 Login
//               </Link>
//               <Link
//                 to="/signup"
//                 className="block px-3 py-2 rounded-md hover:bg-gray-600"
//                 onClick={() => setIsOpen(false)}
//               >
//                 Signup
//               </Link>
//             </>
//           )}
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Navbar;


