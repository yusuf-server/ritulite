"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { sdk } from "@/lib/medusa";
import "./ritulite-auth.css";

export type AuthMode = "login" | "register" | "forgot";

interface AuthCardProps {
  initialMode?: AuthMode;
  redirectTo?: string;
  onSuccess?: () => void;
}

export function AuthCard({
  initialMode = "login",
  redirectTo = "/account",
  onSuccess,
}: AuthCardProps) {
  const router = useRouter();
  const { login, register } = useAuth();

  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const switchMode = (next: AuthMode) => {
    setMode(next);
    setError(null);
    setNotice(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);

    if (mode === "forgot") {
      const cleanEmail = email.trim().toLowerCase();
      if (!cleanEmail) {
        setError("Please enter your email address.");
        return;
      }
      setSubmitting(true);
      try {
        await sdk.auth.resetPassword("customer", "emailpass", {
          identifier: cleanEmail,
        });
        setNotice(
          `If an account exists for ${cleanEmail}, we've sent password reset instructions.`
        );
      } catch (err: unknown) {
        const msg =
          err instanceof Error
            ? err.message
            : "Unable to send reset email. Please try again.";
        setError(msg);
      } finally {
        setSubmitting(false);
      }
      return;
    }

    setSubmitting(true);
    const result =
      mode === "login"
        ? await login(email, password, rememberMe)
        : await register({ firstName, lastName, email, password });
    setSubmitting(false);

    if (!result.ok) {
      setError(result.error || "Something went wrong. Please try again.");
      return;
    }

    if (onSuccess) {
      onSuccess();
    } else {
      router.push(redirectTo);
    }
  };

  const handleSocialNotice = (provider: "Google") => {
    setError(null);
    setNotice(
      `${provider} sign-in is coming soon. Please continue with your email and password.`
    );
  };

  const title =
    mode === "login"
      ? "Welcome back"
      : mode === "register"
        ? "Create your account"
        : "Reset password";

  const subtitle =
    mode === "login"
      ? "Sign in to your Ritulite account"
      : mode === "register"
        ? "Join Ritulite for 20% off subscriptions & rewards"
        : "Enter your email and we'll send a reset link";

  return (
    <div className="auth-card" role="region" aria-label={title}>
      <div className="auth-header">
        <div className="auth-brand-pill">
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
            <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
          </svg>
          <span>Ritulite Member</span>
        </div>
        <h1 className="auth-title">{title}</h1>
        <p className="auth-subtitle">{subtitle}</p>
      </div>

      {error && (
        <div className="auth-alert auth-alert--error" role="alert">
          {error}
        </div>
      )}
      {notice && (
        <div className="auth-alert auth-alert--info" role="status">
          {notice}
        </div>
      )}

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        {mode === "register" && (
          <div className="auth-name-row">
            <div className="auth-field">
              <label className="auth-label" htmlFor="auth-first-name">
                First name
              </label>
              <input
                id="auth-first-name"
                type="text"
                autoComplete="given-name"
                className="auth-input auth-input--no-icon"
                placeholder="Maya"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
              />
            </div>
            <div className="auth-field">
              <label className="auth-label" htmlFor="auth-last-name">
                Last name
              </label>
              <input
                id="auth-last-name"
                type="text"
                autoComplete="family-name"
                className="auth-input auth-input--no-icon"
                placeholder="Lin"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
            </div>
          </div>
        )}

        <div className="auth-field">
          <label className="auth-label" htmlFor="auth-email">
            Email
          </label>
          <div className="auth-input-wrap">
            <span className="auth-input-icon" aria-hidden="true">
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="4" width="20" height="16" rx="3" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </span>
            <input
              id="auth-email"
              type="email"
              inputMode="email"
              autoComplete="email"
              className="auth-input"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
        </div>

        {mode !== "forgot" && (
          <div className="auth-field">
            <label className="auth-label" htmlFor="auth-password">
              Password
            </label>
            <div className="auth-input-wrap">
              <span className="auth-input-icon" aria-hidden="true">
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="11" width="18" height="11" rx="3" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </span>
              <input
                id="auth-password"
                type={showPassword ? "text" : "password"}
                autoComplete={
                  mode === "login" ? "current-password" : "new-password"
                }
                className="auth-input auth-input--password"
                placeholder={
                  mode === "register" ? "At least 8 characters" : "••••••••"
                }
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="auth-eye-btn"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </svg>
                ) : (
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        )}

        {mode === "login" && (
          <div className="auth-options-row">
            <label className="auth-remember">
              <input
                type="checkbox"
                className="auth-checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <span>Remember me</span>
            </label>
            <button
              type="button"
              className="auth-link-btn"
              onClick={() => switchMode("forgot")}
            >
              Forgot password?
            </button>
          </div>
        )}

        <button
          type="submit"
          className="auth-submit-btn"
          disabled={submitting}
        >
          {submitting && <span className="auth-spinner" aria-hidden="true" />}
          <span>
            {mode === "login"
              ? "Continue"
              : mode === "register"
                ? "Create account"
                : "Send reset link"}
          </span>
        </button>
      </form>

      {mode !== "forgot" && (
        <>
          <div className="auth-divider">
            <span>OR</span>
          </div>

          <div className="auth-social-grid">
            <button
              type="button"
              className="auth-social-btn"
              onClick={() => handleSocialNotice("Google")}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                />
              </svg>
              <span>Continue with Google</span>
            </button>
          </div>
        </>
      )}

      <div className="auth-footer-switch">
        {mode === "login" ? (
          <>
            Don&apos;t have an account?
            <button type="button" onClick={() => switchMode("register")}>
              Create one
            </button>
          </>
        ) : mode === "register" ? (
          <>
            Already have an account?
            <button type="button" onClick={() => switchMode("login")}>
              Sign in
            </button>
          </>
        ) : (
          <>
            Remember your password?
            <button type="button" onClick={() => switchMode("login")}>
              Back to sign in
            </button>
          </>
        )}
      </div>
    </div>
  );
}
