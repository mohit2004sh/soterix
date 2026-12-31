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

  async function handleRegister(e: React.FormEvent<HTMLFormElement>) {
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
        throw new Error(data.message || "Registration failed.");
      }

      window.location.href = "/login";

    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "h-[35px] w-full rounded-[5px] border border-[#cccccc] px-3 text-sm text-[#555555] outline-none focus:border-[#66afe9] focus:ring-2 focus:ring-[#66afe9]/20";

  const labelClass =
    "mb-1 block text-sm font-semibold text-[#555555]";

  return (
    <section className="w-full bg-white px-5 py-6 sm:py-8">

      <div className="mx-auto w-full max-w-[450px]">

        {/* Heading */}
        <h1 className="mb-6 text-center text-2xl font-normal text-[#555555] sm:text-[28px]">
          Create your Soterix Medical Account
        </h1>

        <form onSubmit={handleRegister}>

          {/* Email */}
          <div className="mb-3">
            <label htmlFor="email" className={labelClass}>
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
              className={inputClass}
            />
          </div>

          {/* Password */}
          <div className="mb-3">
            <label htmlFor="password" className={labelClass}>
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
              className={inputClass}
            />
          </div>

          {/* Confirm Password */}
          <div className="mb-3">
            <label htmlFor="confirmPassword" className={labelClass}>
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
              className={inputClass}
            />
          </div>

          {/* Device Serial Number */}
          <div className="mb-4">
            <label htmlFor="deviceSerial" className={labelClass}>
              Device Serial No.
            </label>

            <input
              id="deviceSerial"
              type="text"
              placeholder="Device Serial No."
              value={deviceSerial}
              onChange={(e) => setDeviceSerial(e.target.value)}
              required
              className={inputClass}
            />
          </div>

          {/* CAPTCHA */}
          <div className="mb-5 grid grid-cols-1 items-center gap-3 sm:grid-cols-2">

            <div className="flex items-center justify-center">

              <Image
                key={captchaVersion}
                src={`/api/auth/captcha?version=${captchaVersion}`}
                alt="CAPTCHA verification image"
                width={210}
                height={65}
                unoptimized
                className="h-[35px] w-[190px] object-contain"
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
              <label htmlFor="captcha" className={labelClass}>
                Enter Captcha:
              </label>

              <input
                id="captcha"
                type="text"
                value={captcha}
                onChange={(e) => setCaptcha(e.target.value)}
                required
                className={inputClass}
              />
            </div>

          </div>

          {/* Error */}
          {error && (
            <p className="mb-3 text-center text-sm text-red-600" role="alert">
              {error}
            </p>
          )}

          {/* Sign Up */}
          <div className="text-center">
            <button
              type="submit"
              disabled={loading}
              className="rounded-[5px] bg-[#60BDD1] px-7 py-2 text-base text-white transition hover:bg-[#43AFC6] disabled:opacity-60"
            >
              {loading ? "Creating Account..." : "Sign Up"}
            </button>
          </div>

          {/* Login Link */}
          <div className="mt-6 text-center text-sm">
            <Link
              href="/login"
              className="text-[#5185A9] hover:text-[#174F7D] hover:underline"
            >
              Already have an account? Login in
            </Link>
          </div>

        </form>

      </div>

    </section>
  );
}