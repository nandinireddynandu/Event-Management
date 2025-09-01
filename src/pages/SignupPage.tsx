// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import { useForm } from "react-hook-form";

// type SignupFormInputs = {
//   email: string;
//   password: string;
//   confirmPassword: string;
// };

// export default function SignupPage() {
//   const { signup } = useAuth();
//   const navigate = useNavigate();
//   const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<SignupFormInputs>();
//   const [error, setError] = useState("");

//   const onSubmit = async (data: SignupFormInputs) => {
//     setError("");
//     if (data.password !== data.confirmPassword) {
//       setError("Passwords do not match.");
//       return;
//     }
//     const success = await signup(data.email, data.password);
//     if (success) {
//       navigate("/login");
//     } else {
//       setError("Email is already registered or signup failed.");
//     }
//   };

//   return (
//     <div className="max-w-md mx-auto p-4">
//       <h2 className="text-2xl mb-4">Sign Up</h2>
//       <form onSubmit={handleSubmit(onSubmit)} noValidate>
//         <label className="block mb-2" htmlFor="email">Email</label>
//         <input
//           id="email"
//           type="email"
//           placeholder="Email"
//           className="border p-2 rounded w-full mb-4"
//           {...register("email", { required: "Email is required", pattern: { value: /^\S+@\S+$/i, message: "Invalid email format" } })}
//           aria-invalid={errors.email ? "true" : "false"}
//         />
//         {errors.email && <p className="text-red-600 mb-2">{errors.email.message}</p>}

//         <label className="block mb-2" htmlFor="password">Password</label>
//         <input
//           id="password"
//           type="password"
//           placeholder="Password"
//           className="border p-2 rounded w-full mb-4"
//           {...register("password", { required: "Password is required", minLength: { value: 6, message: "Password must be at least 6 characters" } })}
//           aria-invalid={errors.password ? "true" : "false"}
//         />
//         {errors.password && <p className="text-red-600 mb-2">{errors.password.message}</p>}

//         <label className="block mb-2" htmlFor="confirmPassword">Confirm Password</label>
//         <input
//           id="confirmPassword"
//           type="password"
//           placeholder="Confirm Password"
//           className="border p-2 rounded w-full mb-4"
//           {...register("confirmPassword", { required: "Please confirm your password" })}
//           aria-invalid={errors.confirmPassword ? "true" : "false"}
//         />
//         {errors.confirmPassword && <p className="text-red-600 mb-2">{errors.confirmPassword.message}</p>}

//         <button
//           type="submit"
//           disabled={isSubmitting}
//           className={`w-full py-2 rounded text-white ${isSubmitting ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"}`}
//         >
//           {isSubmitting ? "Signing up..." : "Sign Up"}
//         </button>

//         {error && <p className="text-red-600 mt-3">{error}</p>}
//       </form>
//     </div>
//   );
// }

// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import { useForm } from "react-hook-form";

// type SignupFormInputs = {
//   email: string;
//   password: string;
//   confirmPassword: string;
// };

// export default function SignupPage() {
//   const { signup } = useAuth();
//   const navigate = useNavigate();
//   const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<SignupFormInputs>();
//   const [error, setError] = useState("");

//   const onSubmit = async (data: SignupFormInputs) => {
//     setError("");
//     if (data.password !== data.confirmPassword) {
//       setError("Passwords do not match.");
//       return;
//     }
//     const success = await signup(data.email, data.password);
//     if (success) {
//       navigate("/login");
//     } else {
//       setError("Email is already registered or signup failed.");
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
//       <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-md">
//         <h2 className="text-3xl font-bold mb-6 text-center">Sign Up</h2>
//         <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
//           <div>
//             <label htmlFor="email" className="block mb-1 font-semibold">Email</label>
//             <input
//               id="email"
//               type="email"
//               placeholder="Email"
//               className={`w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
//                 errors.email ? "border-red-500" : "border-gray-300"
//               }`}
//               {...register("email", {
//                 required: "Email is required",
//                 pattern: { value: /^\S+@\S+$/i, message: "Invalid email format" },
//               })}
//               aria-invalid={errors.email ? "true" : "false"}
//               disabled={isSubmitting}
//             />
//             {errors.email && (
//               <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
//             )}
//           </div>

//           <div>
//             <label htmlFor="password" className="block mb-1 font-semibold">Password</label>
//             <input
//               id="password"
//               type="password"
//               placeholder="Password"
//               className={`w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
//                 errors.password ? "border-red-500" : "border-gray-300"
//               }`}
//               {...register("password", {
//                 required: "Password is required",
//                 minLength: { value: 6, message: "Password must be at least 6 characters" },
//               })}
//               aria-invalid={errors.password ? "true" : "false"}
//               disabled={isSubmitting}
//             />
//             {errors.password && (
//               <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>
//             )}
//           </div>

//           <div>
//             <label htmlFor="confirmPassword" className="block mb-1 font-semibold">Confirm Password</label>
//             <input
//               id="confirmPassword"
//               type="password"
//               placeholder="Confirm Password"
//               className={`w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
//                 errors.confirmPassword ? "border-red-500" : "border-gray-300"
//               }`}
//               {...register("confirmPassword", {
//                 required: "Please confirm your password",
//               })}
//               aria-invalid={errors.confirmPassword ? "true" : "false"}
//               disabled={isSubmitting}
//             />
//             {errors.confirmPassword && (
//               <p className="mt-1 text-sm text-red-600">{errors.confirmPassword.message}</p>
//             )}
//           </div>

//           <button
//             type="submit"
//             disabled={isSubmitting}
//             className={`w-full py-2 rounded-md text-white transition-colors duration-200 ${
//               isSubmitting ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
//             }`}
//           >
//             {isSubmitting ? "Signing up..." : "Sign Up"}
//           </button>

//           {error && (
//             <p className="mt-3 text-center text-red-600 font-semibold" role="alert">{error}</p>
//           )}
//         </form>
//       </div>
//     </div>
//   );
// }

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useForm } from "react-hook-form";

type SignupFormInputs = {
  email: string;
  password: string;
  confirmPassword: string;
};

export default function SignupPage() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<SignupFormInputs>();
  const [error, setError] = useState("");

  const onSubmit = async (data: SignupFormInputs) => {
    setError("");
    if (data.password !== data.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    const success = await signup(data.email, data.password);
    if (success) {
      navigate("/login");
    } else {
      setError("Email is already registered or signup failed.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl">
        <div className="text-4xl text-center mb-4">✨</div>
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">Create an Account</h2>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="space-y-4 flex flex-col items-center"
        >
          {/* Email */}
          <div className="w-80">
            <label htmlFor="email" className="block mb-1 text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              className={`w-full border px-3 py-2 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.email ? "border-red-500" : "border-gray-300"
              }`}
              {...register("email", {
                required: "Email is required",
                pattern: { value: /^\S+@\S+$/i, message: "Invalid email format" },
              })}
              disabled={isSubmitting}
            />
            {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
          </div>

          {/* Password */}
          <div className="w-80">
            <label htmlFor="password" className="block mb-1 text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              id="password"
              type="password"
              placeholder="••••••••"
              className={`w-full border px-3 py-2 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.password ? "border-red-500" : "border-gray-300"
              }`}
              {...register("password", {
                required: "Password is required",
                minLength: { value: 6, message: "Password must be at least 6 characters" },
              })}
              disabled={isSubmitting}
            />
            {errors.password && (
              <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div className="w-80">
            <label htmlFor="confirmPassword" className="block mb-1 text-sm font-medium text-gray-700">
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              type="password"
              placeholder="••••••••"
              className={`w-full border px-3 py-2 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.confirmPassword ? "border-red-500" : "border-gray-300"
              }`}
              {...register("confirmPassword", { required: "Please confirm your password" })}
              disabled={isSubmitting}
            />
            {errors.confirmPassword && (
              <p className="mt-1 text-xs text-red-600">{errors.confirmPassword.message}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-80 py-2 rounded-md text-white text-sm font-medium transition duration-200 ${
              isSubmitting ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {isSubmitting ? "Signing up..." : "Sign Up"}
          </button>

          {/* Error */}
          {error && (
            <p className="w-80 text-center text-sm text-red-600 font-medium" role="alert">
              {error}
            </p>
          )}
        </form>

        {/* Login Link */}
        <div className="mt-6 text-center text-sm text-gray-700">
          Already have an account?{" "}
          <a href="/login" className="text-blue-600 hover:underline font-medium">
            Log in
          </a>
        </div>
      </div>
    </div>
  );
}
