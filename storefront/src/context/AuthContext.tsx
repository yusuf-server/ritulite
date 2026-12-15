"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { sdk } from "@/lib/medusa";

export interface AuthUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string, rememberMe?: boolean) => Promise<{ ok: boolean; error?: string }>;
  register: (data: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
  }) => Promise<{ ok: boolean; error?: string }>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const AUTH_STORAGE_KEY = "ritulite_auth_user";

function mapCustomerToUser(customer: {
  id?: string;
  email?: string;
  first_name?: string | null;
  last_name?: string | null;
}): AuthUser {
  return {
    id: customer.id || "local-member",
    email: customer.email || "",
    firstName: customer.first_name || customer.email?.split("@")[0] || "Member",
    lastName: customer.last_name || "",
  };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function hydrateSession() {
      // 1. Check local/session storage first for instant UI
      try {
        const stored =
          localStorage.getItem(AUTH_STORAGE_KEY) ||
          sessionStorage.getItem(AUTH_STORAGE_KEY);
        if (stored && active) {
          setUser(JSON.parse(stored) as AuthUser);
        }
      } catch {
        // Ignore storage parse errors
      }

      // 2. Verify with Medusa customer session if token exists
      try {
        const res = (await sdk.store.customer.retrieve()) as {
          customer?: {
            id?: string;
            email?: string;
            first_name?: string | null;
            last_name?: string | null;
          };
        };
        if (res?.customer && active) {
          const mapped = mapCustomerToUser(res.customer);
          setUser(mapped);
          try {
            localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(mapped));
          } catch {
            // Ignore storage errors
          }
        }
      } catch {
        // Not logged in on Medusa backend yet — keep local state if user signed in via demo/local
      } finally {
        if (active) setIsLoading(false);
      }
    }

    hydrateSession();
    return () => {
      active = false;
    };
  }, []);

  const persistUser = useCallback((nextUser: AuthUser | null, rememberMe = true) => {
    setUser(nextUser);
    try {
      localStorage.removeItem(AUTH_STORAGE_KEY);
      sessionStorage.removeItem(AUTH_STORAGE_KEY);
      if (nextUser) {
        const storage = rememberMe ? localStorage : sessionStorage;
        storage.setItem(AUTH_STORAGE_KEY, JSON.stringify(nextUser));
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const login = useCallback(
    async (
      email: string,
      password: string,
      rememberMe = true
    ): Promise<{ ok: boolean; error?: string }> => {
      const cleanEmail = email.trim().toLowerCase();
      if (!cleanEmail || !password) {
        return { ok: false, error: "Please enter both your email and password." };
      }

      try {
        const token = await sdk.auth.login("customer", "emailpass", {
          email: cleanEmail,
          password,
        });

        if (typeof token === "string" && token.length > 0) {
          try {
            const res = (await sdk.store.customer.retrieve()) as {
              customer?: {
                id?: string;
                email?: string;
                first_name?: string | null;
                last_name?: string | null;
              };
            };
            if (res?.customer) {
              persistUser(mapCustomerToUser(res.customer), rememberMe);
              return { ok: true };
            }
          } catch {
            // Fall through with basic email info
          }

          persistUser(
            {
              id: "medusa-customer",
              email: cleanEmail,
              firstName: cleanEmail.split("@")[0] || "Member",
              lastName: "",
            },
            rememberMe
          );
          return { ok: true };
        }

        return { ok: false, error: "Invalid email or password." };
      } catch (err: unknown) {
        const msg =
          err instanceof Error
            ? err.message
            : "Unable to sign in. Please check your email and password.";
        return {
          ok: false,
          error:
            msg.toLowerCase().includes("invalid") || msg.includes("401")
              ? "Invalid email or password. Please try again."
              : msg,
        };
      }
    },
    [persistUser]
  );

  const register = useCallback(
    async ({
      firstName,
      lastName,
      email,
      password,
    }: {
      firstName: string;
      lastName: string;
      email: string;
      password: string;
    }): Promise<{ ok: boolean; error?: string }> => {
      const cleanEmail = email.trim().toLowerCase();
      const cleanFirst = firstName.trim();
      const cleanLast = lastName.trim();

      if (!cleanFirst || !cleanEmail || !password) {
        return { ok: false, error: "Please fill in all required fields." };
      }
      if (password.length < 8) {
        return { ok: false, error: "Password must be at least 8 characters." };
      }

      try {
        await sdk.auth.register("customer", "emailpass", {
          email: cleanEmail,
          password,
        });

        const created = (await sdk.store.customer.create({
          email: cleanEmail,
          first_name: cleanFirst,
          last_name: cleanLast,
        })) as {
          customer?: {
            id?: string;
            email?: string;
            first_name?: string | null;
            last_name?: string | null;
          };
        };

        // Refresh token after customer creation so actor_id is bound to the session
        try {
          await sdk.auth.login("customer", "emailpass", {
            email: cleanEmail,
            password,
          });
        } catch {
          // Non-fatal if registration token is already accepted
        }

        if (created?.customer) {
          persistUser(mapCustomerToUser(created.customer), true);
        } else {
          persistUser(
            {
              id: "medusa-customer",
              email: cleanEmail,
              firstName: cleanFirst,
              lastName: cleanLast,
            },
            true
          );
        }

        return { ok: true };
      } catch (err: unknown) {
        const msg =
          err instanceof Error
            ? err.message
            : "Could not create your account. Please try again.";
        return {
          ok: false,
          error: msg.toLowerCase().includes("exists")
            ? "An account with this email already exists. Try signing in."
            : msg,
        };
      }
    },
    [persistUser]
  );

  const logout = useCallback(async () => {
    try {
      await sdk.auth.logout();
    } catch {
      // Ignore logout network errors
    }
    persistUser(null);
  }, [persistUser]);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        isLoading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside <AuthProvider>");
  }
  return ctx;
}
