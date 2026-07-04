import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import { useState } from "react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen  w-screen bg-gradient-to-br from-blue-100 via-white to-blue-200 flex items-center justify-center px-4">

      <div className="bg-white rounded-2xl shadow-2xl p-8">

        <div className="flex justify-center mb-5">
          <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
            SC
          </div>
        </div>

        <h1 className="text-3xl font-bold text-center text-gray-800">
          Welcome Back
        </h1>

        <p className="text-center text-gray-500 mt-2 mb-8">
          Sign in to your Service Centre account
        </p>

        {/* Form */}

        <form className="space-y-5">

          {/* Email */}

          <div>
            <label className="text-sm font-medium text-gray-700">
              Email / Mobile
            </label>

            <div className="mt-2 flex items-center border rounded-lg px-3 focus-within:ring-2 focus-within:ring-blue-500">

              <Mail size={18} className="text-gray-400" />

              <input
                type="text"
                placeholder="Enter email or mobile"
                className="w-full p-3 outline-none"
              />
            </div>
          </div>

          {/* Password */}

          <div>

            <label className="text-sm font-medium text-gray-700">
              Password
            </label>

            <div className="mt-2 flex items-center border rounded-lg px-3 focus-within:ring-2 focus-within:ring-blue-500">

              <Lock size={18} className="text-gray-400" />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                className="w-full p-3 outline-none"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff
                    size={20}
                    className="text-gray-500 cursor-pointer"
                  />
                ) : (
                  <Eye
                    size={20}
                    className="text-gray-500 cursor-pointer"
                  />
                )}
              </button>

            </div>

          </div>

          {/* Remember */}

          <div className="flex justify-between items-center text-sm">

            <label className="flex items-center gap-2 text-gray-600">

              <input type="checkbox" />

              Remember Me

            </label>

            <button
              type="button"
              className="text-blue-600 hover:underline"
            >
              Forgot Password?
            </button>

          </div>

          {/* Login */}

          <button
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-300"
          >
            Login
          </button>

          {/* Divider */}

          <div className="flex items-center gap-3">

            <hr className="flex-1" />

            <span className="text-gray-400 text-sm">OR</span>

            <hr className="flex-1" />

          </div>

          {/* OTP */}

          <button
            type="button"
            className="w-full border border-blue-600 text-blue-600 hover:bg-blue-50 py-3 rounded-lg transition"
          >
            Continue with OTP
          </button>

        </form>

        {/* Register */}

        <div className="text-center mt-7 text-gray-600">

          New Customer?

          <button className="text-blue-600 font-semibold ml-2 hover:underline">
            Create Account
          </button>

        </div>

      </div>

    </div>
  );
}