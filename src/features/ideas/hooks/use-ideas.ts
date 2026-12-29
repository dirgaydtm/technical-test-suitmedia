import { useEffect, useState } from "react";
import type { IdeasPage } from "../fetch-ideas";

export function useIdeas(query: string) {
  const [result, setResult] = useState<{ query: string; data?: IdeasPage }>();

  useEffect(() => {
    const controller = new AbortController();

    fetch(`/api/ideas${query}`, { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then((data) => setResult({ query, data }))
      .catch(() => controller.signal.aborted || setResult({ query }));

    return () => controller.abort();
  }, [query]);

  const current = result?.query === query ? result : undefined;
  return { data: current?.data, failed: current && !current.data };
}
