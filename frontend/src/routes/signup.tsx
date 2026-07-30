import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import api from "../lib/api";

export const Route = createFileRoute("/signup")({
  component: SignupPage,
  head: () => ({ meta: [{ title: "Sign Up — LinkedOut" }] }),
});

function SignupPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    try {
      const res = await api.post<{ access_token: string; user: { id: number; username: string } }>("/auth/signup/", form);
      localStorage.setItem("access_token", res.access_token);
      localStorage.setItem("user", JSON.stringify(res.user));
      navigate({ to: "/" });
    } catch (err: any) {
      setError(err?.response?.data?.error || "Signup failed");
    }
  }

  return (
    <div className="min-h-screen bg-paper flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-neutral-50 ring-1 ring-black/5 rounded-lg p-8">
        <h1 className="font-serif italic text-xl mb-6">Sign Up</h1>
        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            placeholder="Username"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
            required
            className="w-full border border-ink/10 rounded px-3 py-2 text-sm bg-transparent focus:outline-none focus:ring-1 focus:ring-ink/20"
          />
          <input
            placeholder="Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
            className="w-full border border-ink/10 rounded px-3 py-2 text-sm bg-transparent focus:outline-none focus:ring-1 focus:ring-ink/20"
          />
          <input
            placeholder="Password"
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
            className="w-full border border-ink/10 rounded px-3 py-2 text-sm bg-transparent focus:outline-none focus:ring-1 focus:ring-ink/20"
          />
          <button
            type="submit"
            className="w-full bg-ink text-neutral-50 text-sm font-medium py-2 rounded hover:opacity-90"
          >
            Sign Up
          </button>
        </form>
        <p className="text-xs text-ink/60 mt-4 text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-brand underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
