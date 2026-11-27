import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Upload } from "lucide-react";
import { listVideos } from "@/lib/videos";
import { VideoCard } from "@/components/VideoCard";

export const Route = createFileRoute("/")({
  validateSearch: (s: Record<string, unknown>): { q?: string } =>
    typeof s["q"] === "string" && s["q"] ? { q: s["q"] } : {},
  head: () => ({
    meta: [
      { title: "Kino — Watch and share videos" },
      { name: "description", content: "Kino is a place to upload, watch and share videos." },
      { property: "og:title", content: "Kino — Watch and share videos" },
      { property: "og:description", content: "Upload, watch and share videos on Kino." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const categories = ["All", "Music", "Gaming", "News", "Live", "Comedy", "Sports", "Learning", "Podcasts"];

function Home() {
  const { q } = Route.useSearch();
  const { data, isLoading, isError } = useQuery({
    queryKey: ["videos", q ?? ""],
    queryFn: () => listVideos(q),
  });

  return (
    <main className="min-h-full px-4 pb-12 sm:px-6">
      <nav aria-label="Video categories" className="sticky top-14 z-30 -mx-4 flex gap-2 overflow-x-auto border-b bg-background/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
        {categories.map((category, index) => (
          <span
            key={category}
            aria-current={index === 0 ? "true" : undefined}
            className={`shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium ${
              index === 0
                ? "bg-chip-active text-chip-active-foreground"
                : "bg-chip text-foreground"
            }`}
          >
            {category}
          </span>
        ))}
      </nav>

      {q && <p className="mb-5 mt-5 text-sm text-muted-foreground">Results for “{q}”</p>}

      {isLoading ? (
        <section aria-label="Loading videos" className="grid grid-cols-1 gap-x-4 gap-y-8 pt-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} aria-hidden="true">
              <div className="aspect-video animate-pulse rounded-xl bg-muted" />
              <div className="mt-3 h-4 w-3/4 animate-pulse rounded bg-muted" />
              <div className="mt-2 h-3 w-1/2 animate-pulse rounded bg-muted" />
            </div>
          ))}
        </section>
      ) : isError ? (
        <section className="flex flex-col items-center justify-center py-32 text-center" role="alert">
          <h1 className="text-2xl font-semibold">We couldn’t load videos</h1>
          <p className="mt-2 max-w-md text-muted-foreground">Please try again in a moment.</p>
        </section>
      ) : data && data.length > 0 ? (
        <section aria-label="Videos" className="grid grid-cols-1 gap-x-4 gap-y-8 pt-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {data.map((video) => <VideoCard key={video.id} v={video} />)}
        </section>
      ) : (
        <section className="flex min-h-[65vh] flex-col items-center justify-center px-4 py-20 text-center">
          <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="1.6">
              <rect x="3" y="5" width="18" height="14" rx="3" />
              <path d="m10 9 5 3-5 3V9Z" fill="currentColor" stroke="none" />
            </svg>
          </div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-primary">Kino</p>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {q ? "No videos found" : "Your next favorite video starts here"}
          </h1>
          <p className="mt-3 max-w-md text-muted-foreground">
            {q
              ? "Try a different search, or explore again later."
              : "Kino is ready for its first upload. Share something you’ve made and give the community something to watch."}
          </p>
          {!q && (
            <Link
              to="/upload"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <Upload className="h-4 w-4" aria-hidden="true" />
              Upload your first video
            </Link>
          )}
        </section>
      )}
    </main>
  );
}
