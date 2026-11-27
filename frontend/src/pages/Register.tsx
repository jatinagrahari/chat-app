import { useState, type FC } from "react";
import { Link, useNavigate } from "react-router";
import type { RegisterPayload } from "../types/auth.types";
import { useForm } from "react-hook-form";
import { registerUser } from "../api/auth.api";
import axios from "axios";

const Register: FC = () => {
  const [serverError, setServerError] = useState<string | null>(null);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RegisterPayload>();

  const onSubmit = async (data: RegisterPayload) => {
    try {
      setServerError(null);
      reset();
      const response = await registerUser(data);
      console.log(response.data);
      navigate("/");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const response = error.response?.data?.message;
        setServerError(response ?? "Account Creation failed");
      } else {
        setServerError("something went wrong");
      }
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo + app name */}
        {/* <Link to="/" className="mb-8 flex items-center justify-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 text-base font-bold text-white">
            C
          </div>
          <span className="text-2xl font-semibold text-gray-900">ChatApp</span>
        </Link> */}

        {/* Card */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <h1 className="text-2xl font-bold text-gray-900">
            Create an account
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Join ChatApp and start messaging in seconds.
          </p>

          <form className="mt-6 space-y-5" onSubmit={handleSubmit(onSubmit)}>
            {/* Full name */}
            <div>
              <label
                htmlFor="fullName"
                className="mb-1.5 block text-sm font-medium text-gray-700"
              >
                Full name
              </label>
              <input
                id="fullName"
                {...register("fullName", {
                  required: "Full Name is required",
                  validate: (value) =>
                    value.trim() !== "" || "Full Name is required",
                })}
                type="text"
                autoComplete="name"
                placeholder="John Doe"
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
              />
              {errors.fullName && (
                <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                  {errors.fullName.message}
                </p>
              )}
            </div>

            {/* Username */}
            <div>
              <label
                htmlFor="userName"
                className="mb-1.5 block text-sm font-medium text-gray-700"
              >
                Username
              </label>
              <input
                id="userName"
                {...register("userName", {
                  required: "user name is required",
                  validate: (value) =>
                    value.trim() !== "" || "user name is required",
                })}
                type="text"
                autoComplete="username"
                placeholder="john_doe"
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
              />
              <p className="mt-1 text-xs text-gray-500">
                3-20 characters. Letters, numbers and underscores only.
              </p>
              {errors.userName && (
                <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                  {errors.userName.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-sm font-medium text-gray-700"
              >
                Email
              </label>
              <input
                id="email"
                {...register("email", {
                  required: "Email is required",
                  validate: (value) =>
                    value.trim() !== "" || "Email is required",
                })}
                type="email"
                autoComplete="email"
                placeholder="john@example.com"
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
              />
              {errors.email && (
                <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-1.5 block text-sm font-medium text-gray-700"
              >
                Password
              </label>
              <input
                id="password"
                {...register("password", {
                  required: "password is required",
                  validate: (value) =>
                    value.trim() !== "" || "password is required",
                })}
                type="password"
                autoComplete="new-password"
                placeholder="Create a password"
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
              />
              <p className="mt-1 text-xs text-gray-500">
                Must be at least 8 characters.
              </p>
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
              Create account
            </button>
          </form>
        </div>

        <p className="mt-6 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-medium text-blue-600 hover:text-blue-700"
          >
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
