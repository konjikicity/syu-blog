import Container from "../components/container";
import MoreStories from "../components/more-stories";
import Layout from "../components/layout";
import PageHeading from "../components/page-heading";
import Pagination from "../components/pagination";
import TagFilter from "../components/tag-filter";
import { getPagedPosts, getAllTags } from "../lib/microcms";

type Props = {
  posts: Awaited<ReturnType<typeof getPagedPosts>>["posts"];
  totalCount: number;
  tags: string[];
};

export default function Index({ posts, totalCount, tags }: Props) {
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
        <Pagination totalCount={totalCount} currentPage={1} tag={""} />
        <TagFilter tags={tags} />
      </Container>
    </Layout>
  );
}

export async function getStaticProps() {
  const [{ posts, totalCount }, tags] = await Promise.all([
    getPagedPosts(1),
    getAllTags(),
  ]);
  return {
    props: { posts, totalCount, tags },
    revalidate: 60,
  };
}
