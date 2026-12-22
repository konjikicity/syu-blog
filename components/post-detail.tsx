import Image from "next/image";
import Link from "next/link";
import TagStyle from "./tag-style";
import { DEFAULT_COVER } from "../lib/constants";
import type { Post } from "../lib/microcms";

type Props = {
  post: Post;
  isActive: boolean;
};

const PostDetail = ({ post, isActive }: Props) => {
  const isExternal = !!post.url;

  return (
    <div className={`[grid-area:1/1] min-w-0 p-5 ${isActive ? "" : "invisible"}`}>
      {post.coverImage !== DEFAULT_COVER && (
        <div className="relative aspect-[1200/630] mb-4 bg-bg-subtle border border-border">
          <Image src={post.coverImage} alt="" fill sizes="440px" className="object-cover" />
        </div>
      )}
      <Link
        href={post.url ?? `/posts/${post.slug}`}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className="text-lg font-bold leading-relaxed hover:underline underline-offset-4 [overflow-wrap:anywhere]"
      >
        {post.title}
      </Link>
      {post.excerpt && (
        <p className="mt-2 text-sm text-fg-muted leading-loose line-clamp-4 [overflow-wrap:anywhere]">
          {post.excerpt}
        </p>
      )}
      {post.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-4">
          {post.tags.map((tag) => (
            <TagStyle key={tag} tag={tag} />
          ))}
        </div>
      )}
    </div>
  );
};

export default PostDetail;
