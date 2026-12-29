import type { IdeasParams } from "./params";

type ApiImage = { url: string };

type Meta = {
  from: number | null;
  to: number | null;
  total: number;
  last_page: number;
};

export type Idea = {
  id: number;
  title: string;
  published_at: string;
  image: string | null;
};

type ApiIdea = Omit<Idea, "image"> & {
  small_image?: ApiImage[];
  medium_image?: ApiImage[];
};

export type IdeasPage = Meta & { ideas: Idea[] };

export async function fetchIdeas(params: IdeasParams): Promise<IdeasPage> {
  const query = new URLSearchParams([
    ["page[number]", String(params.page)],
    ["page[size]", String(params.size)],
    ["append[]", "small_image"],
    ["append[]", "medium_image"],
    ["sort", params.sort],
  ]);

  const response = await fetch(`${process.env.IDEAS_API_URL}?${query}`, {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`Ideas API returned ${response.status}`);

  const { data, meta }: { data: ApiIdea[]; meta: Meta } = await response.json();
  const { from, to, total, last_page } = meta;

  const ideas = data.map(({ id, title, published_at, ...images }) => ({
    id,
    title,
    published_at,
    image:
      images.medium_image?.[0]?.url ?? images.small_image?.[0]?.url ?? null,
  }));

  return { ideas, from, to, total, last_page };
}
