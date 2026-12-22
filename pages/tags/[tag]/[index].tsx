import Layout from "../../../components/layout";
import PageHeading from "../../../components/page-heading";
import Container from "../../../components/container";
import MoreStories from "../../../components/more-stories";
import Pagination from "../../../components/pagination";
import { getPostsByTag, getAllTags, POSTS_PER_PAGE } from "../../../lib/microcms";

type Props = {
  posts: Awaited<ReturnType<typeof getPostsByTag>>["posts"];
  tag: string;
  totalCount: number;
  currentPage: number;
};

export default function TagPage({ posts, tag, totalCount, currentPage }: Props) {
  return (
    <Layout title={`${tag}の記事`}>
      <Container>
        <PageHeading title={`${tag}の記事`} />
        <MoreStories posts={posts} totalCount={totalCount} />
        <Pagination totalCount={totalCount} currentPage={currentPage} tag={tag} />
      </Container>
    </Layout>
  );
}

type Params = { params: { tag: string; index: string } };

export async function getStaticProps({ params }: Params) {
  const currentPage = parseInt(params.index, 10);
  const { posts, totalCount } = await getPostsByTag(params.tag, currentPage);
  return {
    props: { posts, tag: params.tag, totalCount, currentPage },
    revalidate: 60,
  };
}

export async function getStaticPaths() {
  const tags = await getAllTags();
  const paths: { params: { tag: string; index: string } }[] = [];
  for (const tag of tags) {
    const { totalCount } = await getPostsByTag(tag, 1);
    const totalPages = Math.ceil(totalCount / POSTS_PER_PAGE);
    for (let i = 1; i <= totalPages; i++) {
      paths.push({ params: { tag, index: i.toString() } });
    }
  }
  return { paths, fallback: "blocking" };
}
