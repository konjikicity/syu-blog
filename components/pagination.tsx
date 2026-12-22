import Link from "next/link";
import { POSTS_PER_PAGE } from "../lib/constants";

type Props = {
  totalCount: number;
  currentPage: number;
  tag: string;
};

const CELL =
  "inline-flex items-center justify-center min-w-[2.75rem] h-11 px-3 text-sm border tabular-nums";
const LINK_CELL = `${CELL} bg-white border-border-strong hover:bg-select`;

const Pagination = ({ totalCount, currentPage, tag }: Props) => {
  const maxPages = Math.ceil(totalCount / POSTS_PER_PAGE);

  if (maxPages <= 1) return null;

  const pageHref = (page: number) =>
    tag === "" ? `/page/${page}` : `/tags/${tag}/${page}`;

  return (
    <nav aria-label="ページ送り" className="flex flex-wrap items-center gap-1.5 mt-4">
      {currentPage > 1 && (
        <Link href={pageHref(currentPage - 1)} className={LINK_CELL}>
          前へ
        </Link>
      )}
      {Array.from({ length: maxPages }, (_, index) => index + 1).map((page) =>
        page === currentPage ? (
          <span
            key={page}
            aria-current="page"
            className={`${CELL} bg-brand border-brand text-fg-inverse font-bold`}
          >
            {page}
          </span>
        ) : (
          <Link key={page} href={pageHref(page)} className={LINK_CELL}>
            {page}
          </Link>
        ),
      )}
      {currentPage < maxPages && (
        <Link href={pageHref(currentPage + 1)} className={LINK_CELL}>
          次へ
        </Link>
      )}
    </nav>
  );
};

export default Pagination;
