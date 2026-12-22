import Link from "next/link";
import Image from "next/image";
import DateFormatter from "./date-formatter";
import KindLabel from "./kind-label";
import { DEFAULT_COVER } from "../lib/constants";
import { getPostKind } from "../lib/post-kind";
import type { Post } from "../lib/microcms";

type Props = {
  post: Post;
  isActive: boolean;
  onActivate: () => void;
};

const PostPreview = ({ post, isActive, onActivate }: Props) => {
  const isExternal = !!post.url;

  return (
    <Link
      href={post.url ?? `/posts/${post.slug}`}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      onMouseEnter={onActivate}
      onFocus={onActivate}
      className={`flex gap-4 p-4 lg:items-center lg:h-full focus-visible:-outline-offset-2 active:bg-select ${
        isActive ? "lg:bg-select" : ""
      }`}
    >
      <div className="min-w-0 flex-1 lg:flex lg:items-center lg:gap-4">
        <div className="flex items-center gap-3 mb-1 lg:contents">
          <KindLabel kind={getPostKind(post)} />
          <span className="lg:order-last lg:ml-auto">
            <DateFormatter dateString={post.date} />
          </span>
        </div>
        <h3 className="font-bold leading-relaxed line-clamp-3 lg:line-clamp-2 [overflow-wrap:anywhere]">
          {post.title}
        </h3>
        {post.excerpt && (
          <p className="mt-1 text-sm text-fg-muted leading-relaxed line-clamp-2 lg:hidden">
            {post.excerpt}
          </p>
        )}
      </div>
      {post.coverImage !== DEFAULT_COVER && (
        <div className="relative w-24 h-16 sm:w-40 sm:h-24 shrink-0 bg-bg-subtle lg:hidden">
          <Image src={post.coverImage} alt="" fill sizes="160px" className="object-cover" />
        </div>
      )}
    </Link>
  );
};

export default PostPreview;
