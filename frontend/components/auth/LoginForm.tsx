
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
          rememberMe,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Invalid email or password.");
      }

      router.push("/");
      router.refresh();

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="w-full bg-white px-5 py-12 sm:py-14">
      <div className="mx-auto w-full max-w-[400px]">

        <h1 className="mb-12 text-left text-[30px] font-normal text-[#555555]">
          Sign In
        </h1>

        <form onSubmit={handleLogin} className="w-full">

          {/* Email */}
          <div className="mb-6">
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-semibold text-[#555555]"
            >
              Email
            </label>

            <input
              id="email"
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              className="h-[42px] w-full rounded-[5px] border border-[#cccccc] px-3 text-base text-[#333333] outline-none transition focus:border-[#66afe9] focus:ring-2 focus:ring-[#66afe9]/20"
            />
          </div>

          {/* Password */}
          <div className="mb-12">
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-semibold text-[#555555]"
            >
              Password
            </label>

            <input
              id="password"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              className="h-[42px] w-full rounded-[5px] border border-[#cccccc] px-3 text-base text-[#333333] outline-none transition focus:border-[#66afe9] focus:ring-2 focus:ring-[#66afe9]/20"
            />
          </div>

          {/* Remember Me and Forgot Password */}
          <div className="mb-11 flex items-center justify-between gap-3">

            <label className="flex cursor-pointer items-center gap-2 text-sm text-[#555555]">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 accent-[#5185A9]"
              />
              Remember me
            </label>

            <Link
              href="/forgot-password"
              className="text-sm text-[#5185A9] transition hover:text-[#174F7D] hover:underline"
            >
              Forgot Password?
            </Link>

          </div>

          {/* Error Message */}
          {error && (
            <p className="mb-5 text-sm text-red-600" role="alert">
              {error}
            </p>
          )}

          {/* Sign In Button */}
          <button
            type="submit"
            disabled={loading}
            className="rounded-[5px] bg-[#60BDD1] px-6 py-2.5 text-base text-white transition hover:bg-[#43AFC6] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>

          {/* Create Account */}
          <div className="mt-10 text-center">
            <Link
              href="/create-account"
              className="text-sm text-[#5185A9] transition hover:text-[#174F7D] hover:underline"
            >
              Create Account
            </Link>
          </div>

        </form>
      </div>
    </section>
  );
}
