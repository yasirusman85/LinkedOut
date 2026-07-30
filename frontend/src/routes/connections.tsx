import { createFileRoute, redirect } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import api from "../lib/api";

export const Route = createFileRoute("/connections")({
  component: ConnectionsPage,
  head: () => ({ meta: [{ title: "Connections — LinkedOut" }] }),
  beforeLoad: () => {
    if (typeof window !== "undefined" && !localStorage.getItem("access_token")) {
      throw redirect({ to: "/login" });
    }
  },
});

interface User {
  id: number;
  username: string;
  bio: string;
  skills: string;
  location: string;
}

function ConnectionsPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    api.get<User[]>("/users/").then(setUsers);
  }, []);

  async function searchUsers() {
    const res = await api.get<User[]>(`/users/?q=${search}`);
    setUsers(res);
  }

  async function connect(userId: number) {
    try {
      await api.post("/connections/request/", { to_user_id: userId });
      alert("Connection request sent!");
    } catch (err: any) {
      alert(err?.response?.data?.error || "Failed");
    }
  }

  return (
    <div className="min-h-screen bg-paper p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="font-serif italic text-2xl mb-6">Find Connections</h1>
        <div className="flex gap-2 mb-6">
          <input
            placeholder="Search by name, skill, location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 border border-ink/10 rounded px-3 py-2 text-sm bg-transparent focus:outline-none focus:ring-1 focus:ring-ink/20"
          />
          <button
            onClick={searchUsers}
            className="bg-ink text-neutral-50 text-sm font-medium px-4 py-2 rounded hover:opacity-90"
          >
            Search
          </button>
        </div>
        <div className="space-y-4">
          {users.map((user) => (
            <div
              key={user.id}
              className="bg-neutral-50 ring-1 ring-black/5 rounded-lg p-5"
            >
              <div className="font-medium">{user.username}</div>
              <p className="text-sm text-ink/60 mt-1">{user.bio}</p>
              <p className="text-xs text-ink/40 mt-1">
                Skills: {user.skills} &middot; Location: {user.location}
              </p>
              <button
                onClick={() => connect(user.id)}
                className="mt-3 text-xs font-medium text-brand hover:underline"
              >
                Connect
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
