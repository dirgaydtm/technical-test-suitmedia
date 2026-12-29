"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";
import { useIdeas } from "../hooks/use-ideas";
import { ideasQuery, PAGE_SIZES, parseIdeasParams } from "../params";
import { IdeaCard } from "./idea-card";
import { Pagination } from "./pagination";

const SELECT_CLASS = "ml-3 rounded-full border border-neutral-300 px-5 py-2.5";

export function IdeaList() {
  const router = useRouter();
  const sectionRef = useRef<HTMLElement>(null);
  const params = parseIdeasParams(useSearchParams());
  const { data, failed } = useIdeas(ideasQuery(params));

  const lastPageQuery =
    data && data.last_page < params.page
      ? ideasQuery({ ...params, page: data.last_page })
      : null;

  useEffect(() => {
    if (lastPageQuery) router.replace(lastPageQuery, { scroll: false });
  }, [lastPageQuery, router]);

  function update(change: { size?: string; sort?: string }) {
    router.push(ideasQuery({ ...params, page: 1, ...change }), {
      scroll: false,
    });
  }

  return (
    <section
      ref={sectionRef}
      aria-label="Idea list"
      className="container scroll-mt-20 py-12 md:scroll-mt-25"
    >
      <div className="mb-10 flex flex-wrap items-center gap-x-8 gap-y-4">
        <p aria-live="polite" className="mr-auto">
          {data?.from
            ? `Showing ${data.from} - ${data.to} of ${data.total}`
            : !failed && "Loading ideas..."}
        </p>
        <label>
          Show per page:
          <select
            value={params.size}
            onChange={(event) => update({ size: event.target.value })}
            className={SELECT_CLASS}
          >
            {PAGE_SIZES.map((size) => (
              <option key={size}>{size}</option>
            ))}
          </select>
        </label>
        <label>
          Sort by:
          <select
            value={params.sort}
            onChange={(event) => update({ sort: event.target.value })}
            className={SELECT_CLASS}
          >
            <option value="-published_at">Newest</option>
            <option value="published_at">Oldest</option>
          </select>
        </label>
      </div>

      {failed ? (
        <div role="alert" className="py-24 text-center">
          <p>Something went wrong while loading the ideas.</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-4 rounded-full bg-suit px-6 py-2.5 text-white"
          >
            Try again
          </button>
        </div>
      ) : (
        <ul
          aria-busy={!data}
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {data
            ? data.ideas.map((idea) => <IdeaCard key={idea.id} {...idea} />)
            : [...Array(params.size).keys()].map((key) => (
                <li
                  key={key}
                  className="aspect-4/5 animate-pulse rounded-lg bg-neutral-200"
                />
              ))}
        </ul>
      )}

      {data && (
        <Pagination
          params={params}
          lastPage={data.last_page}
          onNavigate={() => sectionRef.current?.scrollIntoView()}
        />
      )}
    </section>
  );
}
