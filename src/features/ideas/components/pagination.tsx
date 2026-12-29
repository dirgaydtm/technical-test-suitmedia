import Link from "next/link";
import { type IdeasParams, ideasQuery, visiblePages } from "../params";

type PaginationProps = {
  params: IdeasParams;
  lastPage: number;
  onNavigate: () => void;
};

export function Pagination({ params, lastPage, onNavigate }: PaginationProps) {
  const { page } = params;

  function link(target: number, text: string | number, label: string) {
    const to = Math.min(Math.max(target, 1), lastPage);

    return (
      <Link
        href={ideasQuery({ ...params, page: to })}
        scroll={false}
        onNavigate={onNavigate}
        aria-label={label}
        aria-current={text === page ? "page" : undefined}
        aria-disabled={to === page && text !== page}
        className="grid size-9 place-content-center rounded-lg hover:bg-neutral-100 aria-disabled:pointer-events-none aria-disabled:text-neutral-300 aria-[current=page]:bg-suit aria-[current=page]:text-white"
      >
        {text}
      </Link>
    );
  }

  return (
    <nav aria-label="Pagination" className="mt-16">
      <ul className="flex justify-center">
        <li>{link(1, "«", "First page")}</li>
        <li>{link(page - 1, "‹", "Previous page")}</li>
        {visiblePages(page, lastPage).map((number) => (
          <li key={number}>{link(number, number, `Page ${number}`)}</li>
        ))}
        <li>{link(page + 1, "›", "Next page")}</li>
        <li>{link(lastPage, "»", "Last page")}</li>
      </ul>
    </nav>
  );
}
