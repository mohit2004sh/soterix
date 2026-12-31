
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function RegisterForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [deviceSerial, setDeviceSerial] = useState("");
  const [captcha, setCaptcha] = useState("");
  const [captchaVersion, setCaptchaVersion] = useState(0);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRegister(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (!captcha.trim()) {
      setError("Please enter the CAPTCHA.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
          deviceSerial,
          captcha,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Registration failed."
        );
      }

      window.location.href = "/login";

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
    <section className="w-full bg-white px-5 py-12 sm:py-16">

      <div className="mx-auto w-full max-w-[550px]">

        {/* Heading */}
        <h1 className="mb-12 text-center text-2xl font-normal text-[#555555] sm:text-[32px]">
          Create your Soterix Medical Account
        </h1>

        <form onSubmit={handleRegister}>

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
              className="h-[43px] w-full rounded-[5px] border border-[#cccccc] px-4 text-base outline-none focus:border-[#66afe9] focus:ring-2 focus:ring-[#66afe9]/20"
            />
          </div>

          {/* Password */}
          <div className="mb-6">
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
              autoComplete="new-password"
              className="h-[43px] w-full rounded-[5px] border border-[#cccccc] px-4 text-base outline-none focus:border-[#66afe9] focus:ring-2 focus:ring-[#66afe9]/20"
            />
          </div>

          {/* Confirm Password */}
          <div className="mb-6">
            <label
              htmlFor="confirmPassword"
              className="mb-2 block text-sm font-semibold text-[#555555]"
            >
              Confirm Password
            </label>

            <input
              id="confirmPassword"
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              autoComplete="new-password"
              className="h-[43px] w-full rounded-[5px] border border-[#cccccc] px-4 text-base outline-none focus:border-[#66afe9] focus:ring-2 focus:ring-[#66afe9]/20"
            />
          </div>

          {/* Device Serial Number */}
          <div className="mb-7">
            <label
              htmlFor="deviceSerial"
              className="mb-2 block text-sm font-semibold text-[#555555]"
            >
              Device Serial No.
            </label>

            <input
              id="deviceSerial"
              type="text"
              placeholder="Device Serial No."
              value={deviceSerial}
              onChange={(e) => setDeviceSerial(e.target.value)}
              required
              className="h-[43px] w-full rounded-[5px] border border-[#cccccc] px-4 text-base outline-none focus:border-[#66afe9] focus:ring-2 focus:ring-[#66afe9]/20"
            />
          </div>

          {/* CAPTCHA */}
          <div className="mb-8 grid grid-cols-1 items-center gap-4 sm:grid-cols-2">

            <div className="flex items-center justify-center">

              <Image
                key={captchaVersion}
                src={`/api/auth/captcha?version=${captchaVersion}`}
                alt="CAPTCHA verification image"
                width={210}
                height={65}
                unoptimized
                className="h-[65px] w-[210px] object-contain"
              />

              <button
                type="button"
                onClick={() => {
                  setCaptchaVersion((v) => v + 1);
                  setCaptcha("");
                }}
                aria-label="Refresh CAPTCHA"
                className="ml-2 text-lg text-[#5185A9] hover:text-[#174F7D]"
              >
                ↻
              </button>

            </div>

            <div>
              <label
                htmlFor="captcha"
                className="mb-2 block text-sm font-semibold text-[#555555]"
              >
                Enter Captcha:
              </label>

              <input
                id="captcha"
                type="text"
                value={captcha}
                onChange={(e) => setCaptcha(e.target.value)}
                required
                className="h-[43px] w-full rounded-[5px] border border-[#cccccc] px-3 outline-none focus:border-[#66afe9] focus:ring-2 focus:ring-[#66afe9]/20"
              />
            </div>

          </div>

          {/* Error */}
          {error && (
            <p className="mb-5 text-center text-sm text-red-600" role="alert">
              {error}
            </p>
          )}

          {/* Sign Up */}
          <div className="text-center">
            <button
              type="submit"
              disabled={loading}
              className="rounded-[5px] bg-[#60BDD1] px-7 py-2.5 text-base text-white transition hover:bg-[#43AFC6] disabled:opacity-60"
            >
              {loading ? "Creating Account..." : "Sign Up"}
            </button>
          </div>

          {/* Login Link */}
          <div className="mt-11 text-center text-sm">
            <span className="text-[#5185A9]">
              Already have an account?{" "}
            </span>

            <Link
              href="/login"
              className="text-[#5185A9] hover:text-[#174F7D] hover:underline"
            >
              Login in
            </Link>
          </div>

        </form>

      </div>

    </section>
  );
}
