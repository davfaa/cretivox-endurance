"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";

type LoginFormProps = {
  onLoginSuccess: (accessToken: string) => void;
};

type LoginResponse = {
  accessToken: string;
};

const LOGIN_ENDPOINT = "https://dummyjson.com/user/login";
const DEFAULT_CREDENTIALS = {
  username: "emilys",
  password: "emilyspass",
};

export default function LoginForm({ onLoginSuccess }: LoginFormProps) {
  const [username, setUsername] = useState(DEFAULT_CREDENTIALS.username);
  const [password, setPassword] = useState(DEFAULT_CREDENTIALS.password);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch(LOGIN_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      const data = (await response.json()) as Partial<LoginResponse> & {
        message?: string;
      };

      if (!response.ok) {
        throw new Error(data.message || `HTTP ${response.status}`);
      }

      if (!data.accessToken) {
        throw new Error("Missing access token");
      }

      onLoginSuccess(data.accessToken);
    } catch (caughtError: unknown) {
      const serverMessage =
        caughtError instanceof Error
          ? caughtError.message
          : "Unknown authentication error.";

      setError(`Login failed: ${serverMessage}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-screen overflow-hidden bg-[#111111] px-5 py-8 text-white sm:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(124,58,237,0.12),transparent_32%),radial-gradient(circle_at_78%_18%,rgba(244,239,232,0.08),transparent_30%),linear-gradient(135deg,#111111_0%,#1b1a19_48%,#151515_100%)]" />
      <div className="absolute inset-x-0 top-0 h-32 bg-white/5 blur-3xl" />

      <section className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="max-w-2xl">
          <div className="mb-10 inline-flex rounded-2xl border border-white/20 bg-[#f3efff] px-4 py-3 shadow-2xl shadow-black/30">
            <Image
              src="/assets/logo-cretivox.png"
              alt="Cretivox"
              width={146}
              height={44}
              priority
              className="h-auto w-32 object-contain"
            />
          </div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.28em] text-[#7c3aed]">
            Endurance Test
          </p>
          <h1 className="text-5xl font-black leading-[0.95] text-balance sm:text-7xl">
            Gatekeeping the good stuff.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-white/68 sm:text-lg">
            Sign in to unlock Muhammad Dava Kayla Kalam Perdana&apos;s
            page: a focused front-end build with sharp motion, fierce
            visuals, and a confident Cretivox energy.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="w-full rounded-[2rem] border border-white/15 bg-white/[0.08] p-6 shadow-2xl shadow-black/40 backdrop-blur-2xl sm:p-8"
        >
          <div className="mb-8">
            <p className="text-sm font-medium text-white/58">Protected entry</p>
            <h2 className="mt-2 text-3xl font-bold">Login Gatekeeper</h2>
            <p className="mt-3 max-w-lg text-sm text-white/60">
              Gunakan username <span className="font-semibold">emilys</span> dan password <span className="font-semibold">emilyspass</span> untuk masuk.
            </p>
          </div>

          <label className="mb-5 block">
            <span className="mb-2 block text-sm font-semibold text-white/75">
              Username
            </span>
            <input
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              autoComplete="username"
              className="h-14 w-full rounded-2xl border border-white/12 bg-black/25 px-4 text-base text-white outline-none transition focus:border-[#7c3aed] focus:bg-black/35"
            />
          </label>

          <label className="mb-4 block">
            <span className="mb-2 block text-sm font-semibold text-white/75">
              Password
            </span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              className="h-14 w-full rounded-2xl border border-white/12 bg-black/25 px-4 text-base text-white outline-none transition focus:border-[#7c3aed] focus:bg-black/35"
            />
          </label>

          <div className="min-h-7">
            {error ? <p className="text-sm text-red-200">{error}</p> : null}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="mt-5 flex h-14 w-full items-center justify-center rounded-2xl bg-[#7c3aed] px-5 text-sm font-black uppercase tracking-[0.16em] text-[#151515] transition hover:bg-[#f3efff] disabled:cursor-wait disabled:opacity-70"
          >
            {isLoading ? "Authenticating" : "Enter Portfolio"}
          </button>
        </form>
      </section>
    </main>
  );
}

