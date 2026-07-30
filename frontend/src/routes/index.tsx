import { createFileRoute, useNavigate, redirect } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import api from "../lib/api";

export const Route = createFileRoute("/")({
  component: FeedPage,
  head: () => ({
    meta: [
      { title: "LinkedOut — social network for the unemployed" },
      {
        name: "description",
        content:
          "The anti-LinkedIn. A safe space to vent, share small wins, and connect with people who actually get what unemployment feels like.",
      },
      { property: "og:title", content: "LinkedOut — social network for the unemployed" },
      {
        property: "og:description",
        content:
          "No fake positivity. No humble-brags. No 'excited to announce'. Just honest conversations from people navigating unemployment together.",
      },
    ],
  }),
  beforeLoad: () => {
    if (typeof window !== "undefined" && !localStorage.getItem("access_token")) {
      throw redirect({ to: "/login" });
    }
  },
});

interface Post {
  id: number;
  author: { id: number; username: string };
  content: string;
  post_type: string;
  created_at: string;
}

interface User {
  id: number;
  username: string;
}

function FeedPage() {
  const navigate = useNavigate();
  const [posts, setPosts] = useState<Post[]>([]);
  const [draft, setDraft] = useState("");
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) setUser(JSON.parse(stored));
    api.get<Post[]>("/posts/").then(setPosts).catch(() => {});
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!draft.trim()) return;
    try {
      const newPost = await api.post<Post>("/posts/create/", { content: draft, post_type: "text" });
      setPosts([newPost, ...posts]);
      setDraft("");
    } catch {
      alert("Failed to post");
    }
  }

  return (
    <div className="min-h-screen bg-paper text-ink font-sans selection:bg-brand/10 selection:text-brand">
      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left rail */}
          <aside className="lg:col-span-3 space-y-8">
            <div className="p-6 bg-zinc-50 ring-1 ring-black/5 rounded-lg">
              <div className="font-serif italic text-lg leading-tight mb-1">
                {user?.username || "Loading..."}
              </div>
              <p className="text-sm text-ink/60 leading-normal mb-4">
                Navigating the job market.
              </p>
              <div className="inline-flex items-center gap-2 py-1 px-3 bg-brand/5 ring-1 ring-brand/20 text-brand rounded-full">
                <div className="size-1.5 rounded-full bg-brand" />
                <span className="text-[11px] font-semibold uppercase tracking-wider">
                  Proudly Unemployed
                </span>
              </div>
            </div>

            <nav className="space-y-1">
              <div className="text-[10px] font-semibold uppercase tracking-widest text-ink/40 mb-3 px-3">
                Communities
              </div>
              {[
                { tag: "#ATSHell", count: "1.2k" },
                { tag: "#JustLaidOff", count: "842" },
                { tag: "#FckMondays", count: "4.1k" },
              ].map((c) => (
                <div
                  key={c.tag}
                  className="flex items-center justify-between px-3 py-2 rounded-md hover:bg-zinc-100 transition-colors group cursor-pointer"
                >
                  <span className="text-sm">{c.tag}</span>
                  <span className="text-[10px] font-medium text-ink/40 group-hover:text-brand">
                    {c.count}
                  </span>
                </div>
              ))}
            </nav>
          </aside>

          {/* Feed */}
          <div id="feed" className="lg:col-span-6 space-y-8">
            <form onSubmit={handleSubmit} className="bg-neutral-50 ring-1 ring-black/5 p-4 rounded-lg focus-within:ring-ink/20 transition-shadow">
              <textarea
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                className="w-full bg-transparent border-none focus:ring-0 focus:outline-none text-sm placeholder:text-ink/30 resize-none h-24 font-sans"
                placeholder="What's the latest indignity?"
              />
              <div className="flex justify-between items-center mt-2 pt-3 border-t border-ink/5">
                <div className="text-[10px] font-medium uppercase tracking-widest text-ink/40">
                  Vent / Win / Meme
                </div>
                <button
                  type="submit"
                  disabled={!draft.trim()}
                  className="bg-ink text-neutral-50 text-sm font-medium py-2 px-4 rounded transition-opacity hover:opacity-90 disabled:opacity-40"
                >
                  Post
                </button>
              </div>
            </form>

            <div className="space-y-6">
              {posts.map((p) => (
                <article
                  key={p.id}
                  className="bg-neutral-50 ring-1 ring-black/5 rounded-lg overflow-hidden"
                >
                  <div className="p-6">
                    <header className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="size-8 bg-zinc-200 rounded ring-1 ring-black/5 flex items-center justify-center">
                          <span className="text-[10px] font-medium opacity-40">
                            {p.author?.username?.charAt(0).toUpperCase() || "?"}
                          </span>
                        </div>
                        <div>
                          <div className="text-sm font-medium">{p.author?.username}</div>
                          <div className="text-[10px] text-ink/40">
                            {new Date(p.created_at).toLocaleString()}
                          </div>
                        </div>
                      </div>
                      <div className="text-[10px] font-bold uppercase tracking-tighter text-brand">
                        {p.post_type}
                      </div>
                    </header>
                    <p className="text-base leading-normal max-w-[56ch]">
                      {p.content}
                    </p>
                  </div>
                </article>
              ))}
              {posts.length === 0 && (
                <p className="text-sm text-ink/40 text-center py-12">
                  No posts yet. Be the first to vent.
                </p>
              )}
            </div>
          </div>

          {/* Right rail */}
          <aside className="lg:col-span-3 hidden lg:block">
            <div className="sticky top-24 space-y-8">
              <div className="p-6 bg-brand/5 ring-1 ring-brand/10 rounded-lg">
                <h3 className="font-serif italic text-base mb-3">The Manifesto</h3>
                <p className="text-xs leading-relaxed text-ink/70">
                  Your value is not your output. Your dignity is not your title. Your worth is not determined by an algorithm designed to extract surplus labor.
                </p>
              </div>

              <div className="px-2">
                <div className="text-[10px] font-semibold uppercase tracking-widest text-ink/40 mb-4">
                  Trending Frustrations
                </div>
                <div className="space-y-4">
                  {[
                    { title: '"Competitive Salary"', count: "84 posts today" },
                    { title: "One-way Video Interviews", count: "152 posts today" },
                    { title: "Phantom Job Postings", count: "201 posts today" },
                  ].map((t) => (
                    <div key={t.title}>
                      <div className="text-sm font-medium text-ink hover:text-brand cursor-pointer">
                        {t.title}
                      </div>
                      <div className="text-[10px] text-ink/40 uppercase">{t.count}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
