import { createFileRoute, redirect } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import api from "../lib/api";

export const Route = createFileRoute("/profile/$userId")({
  component: ProfilePage,
  head: () => ({ meta: [{ title: "Profile — LinkedOut" }] }),
  beforeLoad: () => {
    if (typeof window !== "undefined" && !localStorage.getItem("access_token")) {
      throw redirect({ to: "/login" });
    }
  },
});

interface User {
  id: number;
  username: string;
  email: string;
  bio: string;
  location: string;
  skills: string;
  linkedin_url: string;
  created_at: string;
}

interface Post {
  id: number;
  content: string;
  created_at: string;
}

function ProfilePage() {
  const { userId } = Route.useParams();
  const [profile, setProfile] = useState<User | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    if (userId) {
      api.get<User>(`/users/${userId}/`).then(setProfile);
      api.get<Post[]>(`/posts/user/${userId}/`).then(setPosts);
    }
  }, [userId]);

  if (!profile) return <div className="p-6 text-ink/60">Loading...</div>;

  return (
    <div className="min-h-screen bg-paper p-6">
      <div className="max-w-3xl mx-auto">
        <div className="bg-neutral-50 ring-1 ring-black/5 rounded-lg p-6 mb-6">
          <h1 className="font-serif italic text-2xl">{profile.username}</h1>
          <p className="text-sm text-ink/60 mt-2">Email: {profile.email}</p>
          <p className="text-sm text-ink/60 mt-1">Bio: {profile.bio}</p>
          <p className="text-sm text-ink/60 mt-1">Location: {profile.location}</p>
          <p className="text-sm text-ink/60 mt-1">Skills: {profile.skills}</p>
          {profile.linkedin_url && (
            <a
              href={profile.linkedin_url}
              target="_blank"
              className="text-sm text-brand underline mt-2 inline-block"
            >
              LinkedIn
            </a>
          )}
        </div>
        <h2 className="font-serif italic text-xl mb-4">Posts</h2>
        <div className="space-y-4">
          {posts.map((post) => (
            <div
              key={post.id}
              className="bg-neutral-50 ring-1 ring-black/5 rounded-lg p-5"
            >
              <p className="text-sm">{post.content}</p>
              <small className="text-xs text-ink/40">
                {new Date(post.created_at).toLocaleString()}
              </small>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
