import Container from "../../components/container";
import MoreStories from "../../components/more-stories";
import Layout from "../../components/layout";
import PageHeading from "../../components/page-heading";
import Pagination from "../../components/pagination";
import TagFilter from "../../components/tag-filter";
import { getPagedPosts, getAllTags, POSTS_PER_PAGE } from "../../lib/microcms";

type Props = {
  posts: Awaited<ReturnType<typeof getPagedPosts>>["posts"];
  totalCount: number;
  currentPage: number;
  tags: string[];
};

export default function IndexPage({ posts, totalCount, currentPage, tags }: Props) {
  return (
    <Layout>
      <Container>
        <PageHeading
          title={
            <>
              <span className="inline-block">元ネトゲ廃人の、</span>
              <span className="inline-block">エンジニアブログ</span>
            </>
          }
          description="Web技術・日常・個人開発について書いています。"
        />
        <MoreStories posts={posts} totalCount={totalCount} />
        <Pagination totalCount={totalCount} currentPage={currentPage} tag={""} />
        <TagFilter tags={tags} />
      </Container>
    </Layout>
  );
}

export async function getStaticProps(context: any) {
  const currentPage = parseInt(context.params.index, 10);
  const [{ posts, totalCount }, tags] = await Promise.all([
    getPagedPosts(currentPage),
    getAllTags(),
  ]);

  if (isNaN(currentPage) || currentPage < 1 || currentPage > Math.ceil(totalCount / POSTS_PER_PAGE)) {
    return { notFound: true };
  }

  return {
    props: { posts, totalCount, currentPage, tags },
    revalidate: 60,
  };
}

export async function getStaticPaths() {
  const { totalCount } = await getPagedPosts(1);
  const totalPages = Math.ceil(totalCount / POSTS_PER_PAGE);
  const paths = Array.from({ length: totalPages }).map((_, i) => ({
    params: { index: (i + 1).toString() },
  }));
  return { paths, fallback: "blocking" };
}
