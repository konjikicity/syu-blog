import { useState } from "react";
import PostDetail from "./post-detail";
import PostPreview from "./post-preview";
import Window from "./window";
import type { Post } from "../lib/microcms";

type Props = {
  posts: Post[];
  totalCount: number;
};

const MoreStories = ({ posts, totalCount }: Props) => {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const activeSlug = (posts.find((post) => post.slug === selectedSlug) ?? posts[0])?.slug;

  return (
    <Window title="記事一覧" aside={`全${totalCount}件`}>
      {posts.length === 0 ? (
        <p className="p-6 text-fg-muted">
          このページに記事はありません。上のメニューから別のカテゴリを選んでください。
        </p>
      ) : (
        <div className="lg:grid lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <ul className="divide-y divide-border lg:grid lg:auto-rows-[minmax(5.25rem,auto)] lg:content-start lg:border-r lg:border-border-strong">
            {posts.map((post) => (
              <li key={post.slug}>
                <PostPreview
                  post={post}
                  isActive={post.slug === activeSlug}
                  onActivate={() => setSelectedSlug(post.slug)}
                />
              </li>
            ))}
          </ul>
          <div className="hidden lg:grid">
            {posts.map((post) => (
              <PostDetail key={post.slug} post={post} isActive={post.slug === activeSlug} />
            ))}
          </div>
        </div>
      )}
    </Window>
  );
};

export default MoreStories;
