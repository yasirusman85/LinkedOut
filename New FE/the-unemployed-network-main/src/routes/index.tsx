import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import crumpledLetter from "../assets/crumpled-letter.jpg";

export const Route = createFileRoute("/")({
  component: Index,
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
});

type Post = {
  id: string;
  author: string;
  initials: string;
  time: string;
  tag: string;
  kind: "Vent" | "Win" | "Meme";
  body: string;
  italic?: boolean;
  image?: string;
  reactions: { label: string; count: number }[];
};

const initialPosts: Post[] = [
  {
    id: "1",
    author: "Sarah M.",
    initials: "SM",
    time: "4h ago",
    tag: "#ATSHell",
    kind: "Vent",
    body:
      "Five interviews. Five. I met the CEO's dog. I learned their favorite coffee blend. Then, nothing. Complete radio silence for three weeks before a generic automated rejection letter sent at 11 PM on a Sunday.",
    reactions: [
      { label: "Me too", count: 42 },
      { label: "Vents", count: 12 },
    ],
  },
  {
    id: "2",
    author: "Marcus Chen",
    initials: "MC",
    time: "8h ago",
    tag: "#JustLaidOff",
    kind: "Win",
    italic: true,
    body:
      "Today I woke up at 10 AM, made a complex breakfast, and didn't check my email once. I forgot what it felt like to have a soul that wasn't for lease.",
    reactions: [{ label: "Solidarity", count: 128 }],
  },
  {
    id: "3",
    author: "Anonymous",
    initials: "??",
    time: "1d ago",
    tag: "#FckMondays",
    kind: "Meme",
    body:
      "Visual representation of my mood after being told I have 'too much experience' for a junior role.",
    image: crumpledLetter,
    reactions: [
      { label: "Me too", count: 312 },
      { label: "Vents", count: 47 },
    ],
  },
];

const kindColor: Record<Post["kind"], string> = {
  Vent: "text-brand",
  Win: "text-green-600",
  Meme: "text-ink/50",
};

function Index() {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [draft, setDraft] = useState("");

  const submit = () => {
    const body = draft.trim();
    if (!body) return;
    setPosts([
      {
        id: crypto.randomUUID(),
        author: "Jeremy Duncan",
        initials: "JD",
        time: "just now",
        tag: "#ATSHell",
        kind: "Vent",
        body,
        reactions: [
          { label: "Me too", count: 0 },
          { label: "Vents", count: 0 },
        ],
      },
      ...posts,
    ]);
    setDraft("");
  };

  return (
    <div className="min-h-screen bg-paper text-ink font-sans selection:bg-brand/10 selection:text-brand">
      <header className="sticky top-0 z-10 bg-paper/80 backdrop-blur-sm border-b border-ink/5">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <h1 className="font-serif italic text-xl tracking-tight leading-none">
              LinkedOut
            </h1>
            <nav className="hidden md:flex gap-6 text-sm font-medium text-ink/60">
              <a href="#feed" className="text-ink hover:text-brand transition-colors">Feed</a>
              <a href="#void" className="hover:text-ink transition-colors">The Void</a>
              <a href="#manifesto" className="hover:text-ink transition-colors">Manifesto</a>
            </nav>
          </div>
          <div className="size-8 bg-zinc-200 rounded-full ring-1 ring-black/5 flex items-center justify-center">
            <span className="text-[10px] font-medium uppercase opacity-40">JD</span>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left rail */}
          <aside className="lg:col-span-3 space-y-8">
            <div className="p-6 bg-zinc-50 ring-1 ring-black/5 rounded-lg">
              <div className="font-serif italic text-lg leading-tight mb-1">
                Jeremy Duncan
              </div>
              <p className="text-sm text-ink/60 leading-normal mb-4">
                Senior Director of Absolutely Nothing.
              </p>
              <div className="inline-flex items-center gap-2 py-1 px-3 bg-brand/5 ring-1 ring-brand/20 text-brand rounded-full">
                <div className="size-1.5 rounded-full bg-brand" />
                <span className="text-[11px] font-semibold uppercase tracking-wider">
                  Proudly Unemployed since Oct '23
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
                <a
                  key={c.tag}
                  href="#feed"
                  className="flex items-center justify-between px-3 py-2 rounded-md hover:bg-zinc-100 transition-colors group"
                >
                  <span className="text-sm">{c.tag}</span>
                  <span className="text-[10px] font-medium text-ink/40 group-hover:text-brand">
                    {c.count}
                  </span>
                </a>
              ))}
            </nav>
          </aside>

          {/* Feed */}
          <div id="feed" className="lg:col-span-6 space-y-8">
            <div className="bg-neutral-50 ring-1 ring-black/5 p-4 rounded-lg focus-within:ring-ink/20 transition-shadow">
              <textarea
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                className="w-full bg-transparent border-none focus:ring-0 focus:outline-none text-sm placeholder:text-ink/30 resize-none h-24 font-sans"
                placeholder="What's the latest indignity?"
              />
              <div className="flex justify-between items-center mt-2 pt-3 border-t border-ink/5">
                <div className="text-[10px] font-medium uppercase tracking-widest text-ink/40">
                  Anonymous by default
                </div>
                <button
                  onClick={submit}
                  disabled={!draft.trim()}
                  className="bg-ink text-neutral-50 text-sm font-medium py-2 px-4 rounded transition-opacity hover:opacity-90 disabled:opacity-40"
                >
                  Vent
                </button>
              </div>
            </div>

            <div className="space-y-6">
              {posts.map((p) => (
                <article
                  key={p.id}
                  className="bg-neutral-50 ring-1 ring-black/5 rounded-lg overflow-hidden"
                >
                  {p.image && (
                    <img
                      src={p.image}
                      alt="Crumpled resignation letter meme"
                      width={800}
                      height={600}
                      loading="lazy"
                      className="w-full aspect-video object-cover grayscale"
                    />
                  )}
                  <div className="p-6">
                    <header className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="size-8 bg-zinc-200 rounded ring-1 ring-black/5 flex items-center justify-center">
                          <span className="text-[10px] font-medium opacity-40">
                            {p.initials}
                          </span>
                        </div>
                        <div>
                          <div className="text-sm font-medium">{p.author}</div>
                          <div className="text-[10px] text-ink/40">
                            {p.time} • {p.tag}
                          </div>
                        </div>
                      </div>
                      <div
                        className={`text-[10px] font-bold uppercase tracking-tighter ${kindColor[p.kind]}`}
                      >
                        {p.kind}
                      </div>
                    </header>
                    <p
                      className={`text-base leading-normal max-w-[56ch] mb-6 ${p.italic ? "font-serif italic" : ""}`}
                    >
                      {p.body}
                    </p>
                    <div className="flex gap-6 items-center border-t border-ink/5 pt-4">
                      {p.reactions.map((r) => (
                        <button
                          key={r.label}
                          className="flex items-center gap-2 text-xs font-medium text-ink/60 hover:text-ink transition-colors"
                        >
                          <span className="size-1.5 rounded-full bg-ink/30" />
                          {r.count} {r.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Right rail */}
          <aside className="lg:col-span-3 hidden lg:block">
            <div className="sticky top-24 space-y-8">
              <div id="manifesto" className="p-6 bg-brand/5 ring-1 ring-brand/10 rounded-lg">
                <h3 className="font-serif italic text-base mb-3">The Manifesto</h3>
                <p className="text-xs leading-relaxed text-ink/70">
                  Your value is not your output. Your dignity is not your title. Your worth is not determined by an algorithm designed to extract surplus labor.
                </p>
              </div>

              <div id="void" className="px-2">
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
