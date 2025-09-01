// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import { useForm } from "react-hook-form";

// type LoginFormInputs = {
//   email: string;
//   password: string;
// };

// export default function LoginPage() {
//   const { login } = useAuth();
//   const navigate = useNavigate();
//   const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginFormInputs>();
//   const [error, setError] = useState("");

//   const onSubmit = async (data: LoginFormInputs) => {
//     setError("");
//     const success = await login(data.email, data.password);
//     if (success) {
//       navigate("/events");
//     } else {
//       setError("Invalid email or password.");
//     }
//   };

//   return (
//     <div className="max-w-md mx-auto p-4">
//       <h2 className="text-2xl mb-4">Log In</h2>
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
//           {...register("password", { required: "Password is required" })}
//           aria-invalid={errors.password ? "true" : "false"}
//         />
//         {errors.password && <p className="text-red-600 mb-2">{errors.password.message}</p>}

//         <button
//           type="submit"
//           disabled={isSubmitting}
//           className={`w-full py-2 rounded text-white ${isSubmitting ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"}`}
//         >
//           {isSubmitting ? "Logging in..." : "Log In"}
//         </button>

//         {error && <p className="text-red-600 mt-3">{error}</p>}
//       </form>
//     </div>
//   );
// }

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useForm } from "react-hook-form";

type LoginFormInputs = {
  email: string;
  password: string;
};

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormInputs>();
  const [error, setError] = useState("");

  const onSubmit = async (data: LoginFormInputs) => {
    setError("");
    const success = await login(data.email, data.password);
    if (success) {
      navigate("/events");
    } else {
      setError("Invalid email or password.");
    }
  };

  return (
    // <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
    //   <div className="w-full max-w-xs bg-white p-6 rounded-lg shadow-lg">
    //     {/* Logo or Icon */}
    //     {/* <div className="flex justify-center mb-4">
    //       <img
    //       src="https://cdn-icons-png.flaticon.com/512/847/847969.png"
    //       alt="Logo"
    //       className="h-12 w-12"
    //       />

    //     </div> */}
    //     <div className="text-4xl text-center">🔐</div>

    //     {/* Title */}
    //     <h2 className="text-xl font-semibold text-center text-gray-800 mb-6">
    //       Log In to Your Account
    //     </h2>

    //     {/* Form */}
    //     <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
    //       <div>
    //         <label htmlFor="email" className="block mb-1 text-sm font-medium text-gray-700">
    //           Email
    //         </label>
    //         <input
    //           id="email"
    //           type="email"
    //           placeholder="you@example.com"
    //           className={`w-full border px-3 py-2 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
    //             errors.email ? "border-red-500" : "border-gray-300"
    //           }`}
    //           {...register("email", {
    //             required: "Email is required",
    //             pattern: {
    //               value: /^\S+@\S+$/i,
    //               message: "Invalid email format",
    //             },
    //           })}
    //           aria-invalid={errors.email ? "true" : "false"}
    //           disabled={isSubmitting}
    //         />
    //         {errors.email && (
    //           <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
    //         )}
    //       </div>

    //       <div>
    //         <label htmlFor="password" className="block mb-1 text-sm font-medium text-gray-700">
    //           Password
    //         </label>
    //         <input
    //           id="password"
    //           type="password"
    //           placeholder="••••••••"
    //           className={`w-full border px-3 py-2 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
    //             errors.password ? "border-red-500" : "border-gray-300"
    //           }`}
    //           {...register("password", { required: "Password is required" })}
    //           aria-invalid={errors.password ? "true" : "false"}
    //           disabled={isSubmitting}
    //         />
    //         {errors.password && (
    //           <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>
    //         )}
    //         <div className="text-right mt-1">
    //           <a href="/forgot-password" className="text-xs text-blue-600 hover:underline">
    //             Forgot password?
    //           </a>
    //         </div>
    //       </div>

    //       {/* Submit Button */}
    //       <button
    //         type="submit"
    //         disabled={isSubmitting}
    //         className={`w-full py-2 rounded-md text-white text-sm font-medium transition duration-200 ${
    //           isSubmitting ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
    //         }`}
    //       >
    //         {isSubmitting ? "Logging in..." : "Log In"}
    //       </button>

    //       {/* Error Message */}
    //       {error && (
    //         <p className="mt-2 text-center text-sm text-red-600 font-medium" role="alert">
    //           {error}
    //         </p>
    //       )}
    //     </form>

    //     {/* Signup Link */}
    //     <div className="mt-6 text-center text-sm text-gray-700">
    //       Don’t have an account?{" "}
    //       <a href="/signup" className="text-blue-600 hover:underline font-medium">
    //         Sign up
    //       </a>
    //     </div>
    //   </div>
    // </div>
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
  <div className="bg-white p-8 rounded-2xl shadow-xl">
    <div className="text-4xl text-center mb-4">🔐</div>

    <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">
      Log In to Your Account
    </h2>

    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4 flex flex-col items-center">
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
          {...register("email", { required: "Email is required" })}
          disabled={isSubmitting}
        />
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
          {...register("password", { required: "Password is required" })}
          disabled={isSubmitting}
        />
        <div className="text-right mt-1">
          <a href="/forgot-password" className="text-xs text-blue-600 hover:underline">
            Forgot password?
          </a>
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className={`w-80 py-2 rounded-md text-white text-sm font-medium transition duration-200 ${
          isSubmitting ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
        }`}
      >
        {isSubmitting ? "Logging in..." : "Log In"}
      </button>

      {/* Error */}
      {error && (
        <p className="w-80 text-center text-sm text-red-600 font-medium" role="alert">
          {error}
        </p>
      )}
    </form>

    {/* Signup */}
    <div className="mt-6 text-center text-sm text-gray-700">
      Don’t have an account?{" "}
      <a href="/signup" className="text-blue-600 hover:underline font-medium">
        Sign up
      </a>
    </div>
  </div>
</div>

  );
}
