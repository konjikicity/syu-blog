import { useEffect } from "react";
import PostContainer from "../../components/post-container";
import PostBody from "../../components/post-body";
import PostHeader from "../../components/post-header";
import Layout from "../../components/layout";
import Window from "../../components/window";
import { KIND_NAMES } from "../../components/kind-label";
import { getPostKind } from "../../lib/post-kind";
import { getPostBySlug, getAllSlugs } from "../../lib/microcms";
import tocbot from "tocbot";

import {
  FacebookIcon,
  FacebookShareButton,
  HatenaIcon,
  HatenaShareButton,
  LineIcon,
  LineShareButton,
  TwitterIcon,
  TwitterShareButton,
} from "react-share";

type Props = {
  post: {
    slug: string;
    title: string;
    date: string;
    tags: string[];
    coverImage: string;
    htmlContent: string;
    url: string | null;
  };
};

export default function Post({ post }: Props) {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

  const hasHeadings = /<h[23][\s>]/.test(post.htmlContent);
  const kind = getPostKind({ tags: post.tags, url: post.url ?? undefined });

  useEffect(() => {
    if (!hasHeadings) return;
    tocbot.init({
      tocSelector: ".toc",
      contentSelector: ".body",
      headingSelector: "h2, h3",
      headingsOffset: 100,
      scrollSmoothOffset: -100,
    });
    return () => tocbot.destroy();
  }, [post.slug, hasHeadings]);

  return (
    <Layout title={post.title} slug={post.slug} isPost coverImage={post.coverImage}>
      <PostContainer>
        <div className="py-6 sm:py-10 lg:grid lg:grid-cols-[minmax(0,1fr)_16rem] lg:items-start lg:gap-6">
          <Window title={KIND_NAMES[kind]} as="p" className="max-w-[50rem]">
            <article className="px-4 py-6 sm:p-12">
              <PostHeader title={post.title} date={post.date} tags={post.tags} />
              <PostBody content={post.htmlContent} />
            </article>
          </Window>

          {hasHeadings && (
            <Window title="目次" as="p" className="hidden lg:block sticky top-24">
              <nav aria-label="目次" className="toc p-2 text-sm max-h-[calc(100vh-10rem)] overflow-y-auto" />
            </Window>
          )}

          <div className="lg:col-start-1 flex gap-3 mt-6 lg:mt-0">
            <TwitterShareButton url={`${baseUrl}/posts/${post.slug}`} title={post.title}>
              <TwitterIcon size={32} round />
            </TwitterShareButton>
            <FacebookShareButton url={`${baseUrl}/posts/${post.slug}`} quote={post.title}>
              <FacebookIcon size={32} round />
            </FacebookShareButton>
            <LineShareButton url={`${baseUrl}/posts/${post.slug}`} title={post.title}>
              <LineIcon size={32} round />
            </LineShareButton>
            <HatenaShareButton url={`${baseUrl}/posts/${post.slug}`} title={post.title}>
              <HatenaIcon size={32} round />
            </HatenaShareButton>
          </div>
        </div>
      </PostContainer>
    </Layout>
  );
}

export async function getStaticProps({
  params,
  preview,
  previewData,
}: {
  params: { slug: string };
  preview?: boolean;
  previewData?: { draftKey?: string };
}) {
  const draftKey = preview ? previewData?.draftKey : undefined;
  const post = await getPostBySlug(params.slug, draftKey);
  return {
    props: {
      post: {
        slug: post.slug,
        title: post.title,
        date: post.date,
        tags: post.tags,
        coverImage: post.coverImage,
        htmlContent: post.htmlContent,
        url: post.url ?? null,
      },
    },
    ...(preview ? {} : { revalidate: 60 }),
  };
}

export async function getStaticPaths() {
  const slugs = await getAllSlugs();
  return {
    paths: slugs.map((slug) => ({ params: { slug } })),
    fallback: "blocking",
  };
}
