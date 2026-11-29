import { useState, type FC } from "react";
import { Link, useNavigate } from "react-router";
import type { LoginPayload } from "../types/auth.types";
import { useForm } from "react-hook-form";
import { logInUser } from "../api/auth.api";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

const Login: FC = () => {
  const [serverError, setServerError] = useState<string | null>(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginPayload>();

  const onSubmit = async (data: LoginPayload) => {
    try {
      setServerError(null);
      const response = await logInUser(data);
      login(response.data);
      navigate("/");
      // console.log(response.data);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const response = error.response?.data?.message;
        setServerError(response ?? "Login failed");
      } else {
        setServerError("something went wrong");
      }
    }
  };

  return (
    <div className="flex flex-1 items-center justify-center bg-gray-50 px-4 py-8 sm:py-12">
      <div className="w-full max-w-md">
        {/* Logo + app name */}
        <Link to="/" className="mb-8 flex items-center justify-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 text-base font-bold text-white">
            C
          </div>
          <span className="text-2xl font-semibold text-gray-900">ChatApp</span>
        </Link>

        {/* Card */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <h1 className="text-2xl font-bold text-gray-900">Welcome back</h1>
          <p className="mt-1 text-sm text-gray-600">
            Log in to continue chatting with your friends.
          </p>

          <form className="mt-6 space-y-5" onSubmit={handleSubmit(onSubmit)}>
            {/* Username or email */}
            <div>
              <label
                htmlFor="identifier"
                className="mb-1.5 block text-sm font-medium text-gray-700"
              >
                Username or email
              </label>
              <input
                id="identifier"
                {...register("identifier", {
                  required: "username or email is required",
                  validate: (value) =>
                    value.trim() !== "" || "username or email is required",
                })}
                type="text"
                autoComplete="username"
                placeholder="john_doe or john@example.com"
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
              />
              {errors.identifier && (
                <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                  {errors.identifier.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-gray-700"
                >
                  Password
                </label>
                {/* <a
                  href="#"
                  className="text-xs font-medium text-blue-600 hover:text-blue-700"
                >
                  Forgot password?
                </a> */}
              </div>
              <input
                id="password"
                {...register("password", {
                  required: "Password is required",
                })}
                type="password"
                autoComplete="current-password"
                placeholder="Enter your password"
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
              />
              {errors.password && (
                <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Error message placeholder */}
            {serverError && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                {serverError}
              </p>
            )}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Log in
            </button>
          </form>
        </div>

        <p className="mt-6 text-center text-sm text-gray-600">
          Don&apos;t have an account?{" "}
          <Link
            to="/register"
            className="font-medium text-blue-600 hover:text-blue-700"
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
