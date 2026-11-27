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

const chips = ["All", "Music", "Gaming", "News", "Live", "Comedy", "Sports", "Learning", "Podcasts"];

function Home() {
  const { q } = Route.useSearch();
  const { data, isLoading } = useQuery({ queryKey: ["videos", q ?? ""], queryFn: () => listVideos(q) });

  return (
    <div className="px-6 pb-10">
      <div className="sticky top-14 z-30 flex gap-3 overflow-x-auto bg-background py-3">
        {chips.map((c, i) => (
          <span key={c} className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium ${i === 0 ? "bg-chip-active text-chip-active-foreground" : "bg-chip"}`}>
            {c}
          </span>
        ))}
      </div>
      {q && <p className="mb-4 text-sm text-muted-foreground">Results for “{q}”</p>}
      {isLoading ? (
        <div className="grid grid-cols-1 gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i}>
              <div className="aspect-video animate-pulse rounded-xl bg-muted" />
              <div className="mt-3 h-4 w-3/4 animate-pulse rounded bg-muted" />
            </div>
          ))}
        </div>
      ) : data && data.length > 0 ? (
        <div className="grid grid-cols-1 gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {data.map((v) => <VideoCard key={v.id} v={v} />)}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-32 text-center">
          <h2 className="text-2xl font-semibold">{q ? "No videos found" : "No videos yet"}</h2>
          <p className="mt-2 text-muted-foreground">{q ? "Try a different search." : "Be the first to upload a video to Kino."}</p>
          {!q && (
            <Link to="/upload" className="mt-6 flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-medium text-primary-foreground hover:opacity-90">
              <Upload className="h-4 w-4" /> Upload video
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
