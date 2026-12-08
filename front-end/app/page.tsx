"use client";

import { supabase } from "@/lib/supabase";
import { useEffect, useState } from "react";

export default function Home() {
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("Checking recovery session...");
  const [sessionReady, setSessionReady] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function checkRecoverySession() {
      const params = new URLSearchParams(window.location.hash.substring(1));

      const accessToken = params.get("access_token");
      const refreshToken = params.get("refresh_token");

      if (accessToken && refreshToken) {
        const { data, error } = await supabase.auth.setSession({
          access_token: accessToken,
          refresh_token: refreshToken,
        });

        if (!mounted) return;

        if (error) {
          setMessage(error.message);
          return;
        }

        if (data.session) {
          setSessionReady(true);
          setMessage("Enter your new password.");
        }

        return;
      }

      const { data, error } = await supabase.auth.getSession();

      if (!mounted) return;

      if (error) {
        setMessage(error.message);
      } else if (data.session) {
        setSessionReady(true);
        setMessage("Enter your new password.");
      } else {
        setMessage("Recovery session not found. Request a new link.");
      }
    }

    checkRecoverySession();

    return () => {
      mounted = false;
    };
  }, []);

  async function handleReset(e: React.FormEvent) {
    e.preventDefault();

    if (!sessionReady) {
      setMessage("Recovery session not found. Request a new link.");
      return;
    }

    setMessage("Updating password...");

    const { error } = await supabase.auth.updateUser({
      password,
    });

    if (error) {
      setMessage(error.message);
      return;
    }

    setMessage("Password updated successfully!");
    setPassword("");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-950 p-6">
      <form
        onSubmit={handleReset}
        className="w-full max-w-md space-y-5 rounded-xl bg-white p-8"
      >
        <h1 className="text-2xl font-bold text-black">Reset your password</h1>

        <input
          type="password"
          placeholder="Enter your new password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={8}
          required
          className="w-full rounded-lg border p-3 text-black"
        />

        <button
          type="submit"
          disabled={!sessionReady}
          className="w-full rounded-lg bg-black p-3 text-white disabled:opacity-40"
        >
          Update password
        </button>

        <p className="text-sm text-gray-600">{message}</p>
      </form>
    </main>
  );
}
