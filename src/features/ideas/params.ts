export const PAGE_SIZES = [10, 20, 50] as const;
export const SORTS = ["-published_at", "published_at"] as const;

export type IdeasParams = {
  page: number;
  size: (typeof PAGE_SIZES)[number];
  sort: (typeof SORTS)[number];
};

export function parseIdeasParams(query: URLSearchParams): IdeasParams {
  const page = Number(query.get("page"));
  const size = Number(query.get("size"));
  const sort = query.get("sort");

  return {
    page: Number.isSafeInteger(page) && page > 0 ? page : 1,
    size: PAGE_SIZES.find((option) => option === size) ?? PAGE_SIZES[0],
    sort: SORTS.find((option) => option === sort) ?? SORTS[0],
  };
}

export function ideasQuery(params: Record<keyof IdeasParams, string | number>) {
  return `?page=${params.page}&size=${params.size}&sort=${params.sort}`;
}

export function visiblePages(page: number, lastPage: number) {
  const first = Math.max(1, Math.min(page - 2, lastPage - 4));
  const count = Math.min(5, lastPage);
  return Array.from({ length: count }, (_, index) => first + index);
}
