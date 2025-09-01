// // import { createContext, useContext, useState, type ReactNode } from 'react';

// // type User = {
// //   email: string;
// // };

// // type AuthContextType = {
// //   user: User | null;
// //   login: (email: string) => void;
// //   logout: () => void;
// // };

// // const AuthContext = createContext<AuthContextType | undefined>(undefined);

// // export const AuthProvider = ({ children }: { children: ReactNode }) => {
// //   const [user, setUser] = useState<User | null>(null);

// //   const login = (email: string) => {
// //     setUser({ email });
// //     localStorage.setItem('user', JSON.stringify({ email }));
// //   };

// //   const logout = () => {
// //     setUser(null);
// //     localStorage.removeItem('user');
// //   };

// //   return (
// //     <AuthContext.Provider value={{ user, login, logout }}>
// //       {children}
// //     </AuthContext.Provider>
// //   );
// // };

// // // eslint-disable-next-line react-refresh/only-export-components
// // export const useAuth = () => {
// //   const context = useContext(AuthContext);
// //   if (!context) throw new Error("useAuth must be used inside AuthProvider");
// //   return context;
// // };

// import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

// type User = {
//   email: string;
//   isAdmin?: boolean;
// };

// type AuthContextType = {
//   user: User | null;
//   loading: boolean;
//   login: (email: string) => void;
//   logout: () => void;
// };

// export const AuthContext = createContext<AuthContextType | undefined>(undefined);

// export const AuthProvider = ({ children }: { children: ReactNode }) => {
//   const [user, setUser] = useState<User | null>(null);
//   const [loading, setLoading] = useState(true); // <-- NEW

//   useEffect(() => {
//     const savedUser = localStorage.getItem('user');
//     if (savedUser) {
//       setUser(JSON.parse(savedUser));
//     }
//     setLoading(false); // <-- DONE loading check
//   }, []);
  

//   const login = (email: string) => {
//     if (!email.includes('@')) {
//       alert('Please enter a valid email');
//       return;
//     }
//     const userData = { email };
//     setUser(userData);
//     localStorage.setItem('user', JSON.stringify(userData));
//   };

//   const logout = () => {
//     setUser(null);
//     localStorage.removeItem('user');
//   };

//   return (
//     <AuthContext.Provider value={{ user, login, logout, loading }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) throw new Error("useAuth must be used inside AuthProvider");
//   return context;
// };
// src/context/AuthContext.tsx
// import { createContext, useState, useEffect, type ReactNode, useContext } from 'react';

// type User = {
//   email: string;
//   isAdmin?: boolean; // add admin support
// };

// type AuthContextType = {
//   user: User | null;
//   loading: boolean;
//   login: (email: string) => void;
//   logout: () => void;
// };

// // eslint-disable-next-line react-refresh/only-export-components
// export const AuthContext = createContext<AuthContextType | undefined>(undefined);

// export const AuthProvider = ({ children }: { children: ReactNode }) => {
//   const [user, setUser] = useState<User | null>(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const savedUser = localStorage.getItem('user');
//     if (savedUser) {
//       setUser(JSON.parse(savedUser));
//     }
//     setLoading(false);
//   }, []);

//   const login = (email: string) => {
//     if (!email.includes('@')) {
//       alert('Please enter a valid email');
//       return;
//     }

//     const isAdmin = email === 'admin@example.com'; // 💡 simple logic to assign admin

//     const userData = { email, isAdmin };
//     setUser(userData);
//     localStorage.setItem('user', JSON.stringify(userData));
//   };

//   const logout = () => {
//     setUser(null);
//     localStorage.removeItem('user');
//   };

//   return (
//     <AuthContext.Provider value={{ user, login, logout, loading }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// // eslint-disable-next-line react-refresh/only-export-components
// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) throw new Error("useAuth must be used inside AuthProvider");
//   return context;
// };

// import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

// type User = {
//   isAdmin: unknown;
//   id: number;
//   email: string;
//   password: string;
//   role?: "admin" | "user"; // optional role for future use
// };

// type AuthContextType = {
//   user: User | null;
//   loading: boolean;
//   login: (email: string, password: string) => Promise<boolean>;
//   signup: (email: string, password: string) => Promise<boolean>;
//   logout: () => void;
// };

// // eslint-disable-next-line react-refresh/only-export-components
// export const AuthContext = createContext<AuthContextType | undefined>(undefined);

// export const AuthProvider = ({ children }: { children: ReactNode }) => {
//   const [user, setUser] = useState<User | null>(null);
//   const [loading, setLoading] = useState(true);

//   // Load user from localStorage on mount
//   useEffect(() => {
//     const savedUser = localStorage.getItem("user");
//     if (savedUser) {
//       setUser(JSON.parse(savedUser));
//     }
//     setLoading(false);
//   }, []);

//   /** Login: validate email+password against json-server */
//   const login = async (email: string, password: string): Promise<boolean> => {
//     try {
//       const res = await fetch(`http://localhost:3000/users?email=${email}`);
//       const users: User[] = await res.json();

//       if (users.length === 0 || users[0].password !== password) {
//         return false; // invalid credentials
//       }

//       setUser(users[0]);
//       localStorage.setItem("user", JSON.stringify(users[0]));
//       return true;
//     } catch (err) {
//       console.error("Login error:", err);
//       return false;
//     }
//   };

//   /** Signup: prevent duplicate email, then create */
//   const signup = async (email: string, password: string): Promise<boolean> => {
//     try {
//       // Check for existing email
//       const res = await fetch(`http://localhost:3000/users?email=${email}`);
//       const existingUsers: User[] = await res.json();

//       if (existingUsers.length > 0) {
//         return false; // email already registered
//       }

//       // Create new user
//       const createRes = await fetch("http://localhost:3000/users", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, password }),
//       });

//       if (!createRes.ok) {
//         return false;
//       }

//       return true;
//     } catch (err) {
//       console.error("Signup error:", err);
//       return false;
//     }
//   };

//   /** Logout: clear state + storage */
//   const logout = () => {
//     setUser(null);
//     localStorage.removeItem("user");
//   };

//   return (
//     <AuthContext.Provider value={{ user, login, signup, logout, loading }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// // eslint-disable-next-line react-refresh/only-export-components
// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) throw new Error("useAuth must be used within AuthProvider");
//   return context;
// };

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

type User = {
  name: string;
  password?: string;
  isAdmin: unknown;
  id: number;
  email: string;
  role?: "user" | "admin";
};

type AuthContextType = {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
};

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const res = await fetch(`http://localhost:3000/users?email=${encodeURIComponent(email)}`);
      const users: User[] = await res.json();

      if (users.length === 0 || users[0].password !== password) return false;

      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { password: _, ...userWithoutPassword } = users[0];
      setUser(userWithoutPassword); 
      localStorage.setItem("user", JSON.stringify(userWithoutPassword));
      return true;
    } catch {
      return false;
    }
  };

  // const signup = async (email: string, password: string) => {
  //   try {
  //     const res = await fetch(`http://localhost:3000/users?email=${email}`);
  //     const existing: User[] = await res.json();

  //     if (existing.length > 0) return false;

  //     const createRes = await fetch("http://localhost:3000/users", {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify({ email, password, role: "user" })
  //     });

  //     return createRes.ok;
  //   } catch {
  //     return false;
  //   }
  // };

  const signup = async (email: string, password: string): Promise<boolean> => {
  try {
    const res = await fetch(`http://localhost:3000/users?email=${encodeURIComponent(email)}`);
    if (!res.ok) {
      console.error("Check email failed:", res.status);
      return false;
    }
    const existingUsers: User[] = await res.json();

    if (existingUsers.length > 0) {
      return false; // already registered
    }

    const createRes = await fetch("http://localhost:3000/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, role: "user" })
    });

    return createRes.ok;
  } catch (err) {
    console.error("Signup error:", err);
    return false;
  }
};


  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
