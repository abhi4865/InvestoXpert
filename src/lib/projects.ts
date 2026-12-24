import { projects, type Project } from "@/data/content";

export const filters = [
  { id: "newest", label: "Newest" },
  { id: "roi", label: "Highest ROI" },
  { id: "luxury", label: "Luxury" },
  { id: "ready", label: "Ready To Move" },
  { id: "construction", label: "Under construction" },
] as const;

export type FilterId = (typeof filters)[number]["id"];

export type Search = {
  filter: FilterId;
  query: string;
  type: Project["type"] | "";
};

type RawParams = Record<string, string | string[] | undefined>;

const first = (value: string | string[] | undefined) =>
  (Array.isArray(value) ? value[0] : value) ?? "";

/** Validates untrusted URL parameters. */
export function parseSearch(params: RawParams): Search {
  const filter = filters.find((f) => f.id === first(params.filter))?.id ?? "newest";
  const type = first(params.type);

  return {
    filter,
    query: first(params.q).trim().slice(0, 100),
    type: type === "residential" || type === "commercial" ? type : "",
  };
}

/** Runs on the server. Async so a database or API call can replace the static data. */
export async function getFeaturedProjects({ filter, query, type }: Search): Promise<Project[]> {
  const needle = query.toLowerCase();

  const matches = projects.filter((p) => {
    if (type && p.type !== type) return false;
    if (needle && !`${p.name} ${p.location} ${p.builder}`.toLowerCase().includes(needle)) return false;
    if (filter === "luxury") return p.tag === "Luxury" || p.tag === "Premium";
    if (filter === "ready") return p.status === "ready";
    if (filter === "construction") return p.status === "under-construction";
    return true;
  });

  return filter === "roi" ? matches.sort((a, b) => b.score - a.score) : matches;
}
